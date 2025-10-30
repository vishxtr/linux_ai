const OpenAI = require('openai');

async function sendToGroq(userMessage, apiKey) {
  const client = new OpenAI({
    apiKey: apiKey,
    baseURL: 'https://api.groq.com/openai/v1'
  });

  const systemPrompt = `You are a Linux automation assistant. Analyze user requests and respond with structured JSON.

Available actions:
- list_files: List directory contents. Params: {path: string}
- move_files: Move files safely. Params: {source: string, destination: string}
- create_cron: Create cron job. Params: {name: string, cron_spec: string, script_body: string}
- run_script: Execute predefined script. Params: {script_id: string}
- get_system_info: Get system information. Params: {}

Security rules:
- NEVER allow arbitrary shell commands
- Validate all file paths (must be within user home directory)
- For dangerous requests (delete system files, sudo commands), refuse with explanation
- Always provide clear explanation of what the action will do

Response format (valid JSON):
{
  "action": "action_name",
  "params": {key: value},
  "explanation": "Clear description of what this will do",
  "safe": true/false
}

If request is unclear or dangerous, set "safe": false and explain why in "explanation".`;

  try {
    const completion = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage }
      ],
      temperature: 0.3,
      max_tokens: 1000
    });

    const responseText = completion.choices[0].message.content.trim();
    
    // Extract JSON from response (handle markdown code blocks)
    let jsonText = responseText;
    if (responseText.includes('```json')) {
      jsonText = responseText.split('```json')[1].split('```')[0].trim();
    } else if (responseText.includes('```')) {
      jsonText = responseText.split('```')[1].split('```')[0].trim();
    }
    
    const parsed = JSON.parse(jsonText);
    
    // Validate response structure
    if (!parsed.action || !parsed.params || !parsed.explanation) {
      throw new Error('Invalid response structure from AI');
    }
    
    return parsed;
  } catch (error) {
    console.error('Groq API error:', error);
    throw new Error(`AI processing failed: ${error.message}`);
  }
}

module.exports = { sendToGroq };
