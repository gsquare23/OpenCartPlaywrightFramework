
export class APIAuth {

  static bearerToken(token: string): Record<string, string> {
    return {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    };
  }

  static apiKey(apiKey: string): Record<string, string> {
    return {
      'x-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    };
  }

  static basicAuth(username: string, password: string): Record<string, string> {
    const credentials = Buffer
      .from(`${username}:${password}`)
      .toString('base64');

    return {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/json'
    };
  }
}
