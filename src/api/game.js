import { get, post } from './client'

export function getGameState() {
    return get('game')
}

export function assign_worker_to_production_slot(townId, slotId, workerDelta) {
    return post('game/actions/assign-worker-to-production-slot', { townId, slotId, workerDelta })
}

export function advance_game() {
    return post('game/advance')
}
