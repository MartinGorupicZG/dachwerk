/* Finished jobs, newest first; Projects.astro shows them on /hr/projekti/ and /de/projekte/.

   Only real photos of real jobs. They go to src/assets/projects/<id>/ and are ordered by
   file name; the first one is the main photo. Remove the location data (EXIF) before
   adding them: the repository is public.

   id          folder name, also the address of the job on the page (#id)
   services    'flat' | 'pitched' | 'metalwork' | 'repairs', the main one first
   year, area  numbers (area in m²); leave out what is not known
   client      only for jobs done as a subcontractor: name of the main contractor
   consent     true once the main contractor has agreed in writing. Until then
               a job with a client is not published.
   hr, de      title, place, text, alt (one description per photo) */
export const projects = [];

/* Empty places, visible only on the local server while there are no jobs above. */
export const sampleProjects = ['flat', 'pitched', 'metalwork'];
