export async function get(path) {
    const response = await fetch(`/api/${path}`)

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`)
    }

    return response.json()
}

export async function post(path, body) {
    const response = await fetch(`/api/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    })

    //TODO: we can make a helper of this.
    const data = await response.json()

    if (!response.ok) {
        throw new Error(data.error || `Request failed: ${response.status}`)
    }

    return data
}
