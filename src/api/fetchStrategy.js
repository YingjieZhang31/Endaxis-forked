export async function executeFetch() {
    const base = import.meta.env.BASE_URL
    const response = await fetch(`${base}gamedata.json`)

    if (!response.ok) {
        throw new Error(`Local load failed: ${response.statusText}`)
    }

    return await response.json()
}