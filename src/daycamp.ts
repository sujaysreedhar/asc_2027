/**
 * Entry for /day-camp/. The page is static (rendered at build time by renderDayCampBody), so it needs
 * only the shared stylesheet and the photo viewer: no sky, no scroll choreography.
 */
import './styles/main.css'
import { viewer } from './ui/basics.ts'

viewer()
