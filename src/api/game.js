import { get } from './client'

export function getGameState() {
    return get('game')
}
