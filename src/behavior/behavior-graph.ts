import type { RandomSource } from '../core/random';
import type { StateId } from '../core/types';

export interface BehaviorContext {
    readonly hour: number;
    readonly hasActiveBall: boolean;
    readonly petEnergy?: number;
    readonly petMood?: number;
}

export type TransitionCondition = (context: BehaviorContext) => boolean;

export interface BehaviorTransition {
    readonly to: StateId;
    readonly weight: number;
    readonly condition?: TransitionCondition;
}

export interface BehaviorNode {
    readonly state: StateId;
    readonly transitions: readonly BehaviorTransition[];
}

export interface LegacySequenceNode {
    readonly state: StateId;
    readonly possibleNextStates: readonly StateId[];
}

export interface LegacySequenceTree {
    readonly startingState: StateId;
    readonly sequenceStates: readonly LegacySequenceNode[];
}

export class InvalidBehaviorGraphError extends Error {}

export class BehaviorGraph {
    readonly startingState: StateId;
    private readonly nodes: ReadonlyMap<StateId, BehaviorNode>;

    constructor(startingState: StateId, nodes: readonly BehaviorNode[]) {
        this.startingState = startingState;
        const map = new Map<StateId, BehaviorNode>();
        for (const node of nodes) {
            if (map.has(node.state)) {
                throw new InvalidBehaviorGraphError(`Duplicate behavior node: ${node.state}`);
            }
            if (node.transitions.length === 0) {
                throw new InvalidBehaviorGraphError(`Behavior node has no transitions: ${node.state}`);
            }
            for (const transition of node.transitions) {
                if (!Number.isFinite(transition.weight) || transition.weight <= 0) {
                    throw new InvalidBehaviorGraphError(
                        `Transition ${node.state} -> ${transition.to} has invalid weight ${transition.weight}`,
                    );
                }
            }
            map.set(node.state, Object.freeze({
                state: node.state,
                transitions: Object.freeze([...node.transitions]),
            }));
        }
        if (!map.has(startingState)) {
            throw new InvalidBehaviorGraphError(`Starting state is not registered: ${startingState}`);
        }
        this.nodes = map;
    }

    static fromLegacy(tree: LegacySequenceTree): BehaviorGraph {
        const nodes = tree.sequenceStates.map((node): BehaviorNode => {
            const weights = new Map<StateId, number>();
            for (const target of node.possibleNextStates) {
                weights.set(target, (weights.get(target) ?? 0) + 1);
            }
            return {
                state: node.state,
                transitions: [...weights].map(([to, weight]) => ({ to, weight })),
            };
        });
        return new BehaviorGraph(tree.startingState, nodes);
    }

    getNode(state: StateId): BehaviorNode | undefined {
        return this.nodes.get(state);
    }

    chooseNext(state: StateId, context: BehaviorContext, random: RandomSource): StateId {
        const node = this.nodes.get(state);
        if (!node) {
            throw new InvalidBehaviorGraphError(`No behavior node for state: ${state}`);
        }
        const candidates = node.transitions.filter(
            (transition) => transition.condition?.(context) ?? true,
        );
        if (candidates.length === 0) {
            throw new InvalidBehaviorGraphError(`No eligible transition from state: ${state}`);
        }
        const totalWeight = candidates.reduce((sum, transition) => sum + transition.weight, 0);
        let cursor = random.next() * totalWeight;
        for (const transition of candidates) {
            cursor -= transition.weight;
            if (cursor < 0) return transition.to;
        }
        return candidates[candidates.length - 1]!.to;
    }

    entries(): readonly BehaviorNode[] {
        return [...this.nodes.values()];
    }
}
