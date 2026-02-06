import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ForestFact, Threat, Action } from '../backend';

interface EducationalContent {
  facts: ForestFact[];
  threats: Threat[];
  actions: Action[];
}

export function useEducationalContent() {
  const { actor, isFetching: isActorFetching } = useActor();

  return useQuery<EducationalContent>({
    queryKey: ['educational-content'],
    queryFn: async () => {
      if (!actor) {
        throw new Error('Actor not initialized');
      }
      const content = await actor.getAllEducationalContent();
      return content;
    },
    enabled: !!actor && !isActorFetching,
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
}
