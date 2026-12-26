const ENDPOINT = 'https://api.web3forms.com/submit'
const GIVE_UP_AFTER = 15000 // ms

// Sends the form through Web3Forms, which emails it to the address the key
// belongs to. Throws if it was not accepted.
export default async function sendMessage(key, { firstName, lastName, email, message, botcheck }) {
  const name = `${firstName.trim()} ${lastName.trim()}`.trim()
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: key,
      subject: `Portfolio message from ${name}`,
      from_name: name,
      name,
      email: email.trim(), // replies go here
      message: message.trim(),
      botcheck: Boolean(botcheck),
    }),
    signal: AbortSignal.timeout(GIVE_UP_AFTER),
  })
  const result = await response.json()
  if (!response.ok || !result.success) throw new Error(result.message)
}
