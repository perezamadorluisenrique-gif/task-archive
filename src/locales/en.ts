// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.archiveCompleted': 'Archive completed tasks',
  'command.archiveTask': 'Archive the current task',

  // Notices
  'notice.openNote': 'Open a note first.',
  'notice.clickTask': 'Click inside a task first.',
  'notice.alreadyArchived': 'That task is already in the archive.',
  'notice.noneSelected': 'No completed tasks in the selection.',
  'notice.noneToArchive': 'No completed tasks to archive.',
  'notice.changed': 'The note changed while archiving. Nothing was removed from it; check for duplicates and run the command again.',
  'notice.changedCopied': 'The note changed while archiving. Nothing was removed from it, but the tasks were already copied to “{note}”; check for duplicates and run the command again.',
  'notice.archived': 'Tasks archived: {count}.',
  'notice.archivedTo': 'Tasks archived to “{note}”: {count}.',
  'notice.failed': 'Could not archive the tasks. Nothing was removed.',

  // Settings
  'setting.whichTasks': 'Which tasks',
  'setting.whereTheyGo': 'Where they go',
  'setting.doneMarkers.name': 'Finished markers',
  'setting.doneMarkers.desc': 'Checkbox characters that mean finished, without spaces. For example xX- also archives [-].',
  'setting.includeNested.name': 'Archive finished sub-tasks of open tasks',
  'setting.includeNested.desc': 'Off: a finished task inside an unfinished one stays until its parent is finished too.',
  'setting.archiveNote.name': 'Archive note',
  'setting.archiveNote.desc': 'Path of a note that receives the tasks, such as Archive/Tasks.md. Created if missing. Leave empty to archive inside the same note.',
  'setting.heading.name': 'Archive heading',
  'setting.heading.desc': 'The tasks go at the end of this section, created at the end of the note if missing.',
  'setting.headingLevel.name': 'Heading level',
  'setting.headingLevel.desc': 'Level of the archive heading.',
  'setting.headingLevel.option': 'Heading {level}',
  'setting.groupByDate.name': 'Group by date',
  'setting.groupByDate.desc': 'Put the tasks under a smaller heading with today’s date, reused when you archive again the same day.',
  'setting.dateFormat.name': 'Date format',
  'setting.dateFormat.desc': 'For the date heading, for example YYYY-MM-DD.',
} as const;

export default en;
