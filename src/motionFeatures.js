// Loaded on demand by <LazyMotion> in App.jsx, so Framer Motion's feature code
// (animations, gestures, layout) lands in an async chunk instead of the initial
// bundle. domMax rather than domAnimation because the navbar's active-link pill
// uses layoutId, which needs the layout feature.
import { domMax } from 'framer-motion';

export default domMax;
