import { CLASSES } from '../src/data/trainers';
import { drawHuman } from '../src/gfx/human';
import { hash } from '../src/core/rng';
export { CLASSES };
/** Formkennung je Klasse (nur Umriss und Teile, keine Farbwerte) */
export const trainersForTest = () => CLASSES.map(c => hash([...drawHuman({ skin: 1, hair: 1, hairStyle: 1, top: '#aa4444', pants: '#334466', hat: null, ...c.look }, 0, 0, 'geh').part].join()) + '');
