import { SpeciesCatalog } from '../pet/species';
import { BUILT_IN_SPECIES } from './catalog';

export function createBuiltInSpeciesCatalog(): SpeciesCatalog {
    return new SpeciesCatalog(BUILT_IN_SPECIES);
}
