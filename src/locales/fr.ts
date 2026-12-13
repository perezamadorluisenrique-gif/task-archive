import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.archiveCompleted': 'Archiver les tâches terminées',
  'command.archiveTask': 'Archiver la tâche actuelle',

  'notice.openNote': 'Ouvrez d\'abord une note.',
  'notice.clickTask': 'Cliquez d\'abord à l\'intérieur d\'une tâche.',
  'notice.alreadyArchived': 'Cette tâche est déjà dans l\'archive.',
  'notice.noneSelected': 'Aucune tâche terminée dans la sélection.',
  'notice.noneToArchive': 'Aucune tâche terminée à archiver.',
  'notice.changed': 'La note a changé pendant l\'archivage. Rien n\'en a été supprimé ; vérifiez les doublons et relancez la commande.',
  'notice.changedCopied': 'La note a changé pendant l\'archivage. Rien n\'en a été supprimé, mais les tâches avaient déjà été copiées dans « {note} » ; vérifiez les doublons et relancez la commande.',
  'notice.archived': 'Tâches archivées : {count}.',
  'notice.archivedTo': 'Tâches archivées dans « {note} » : {count}.',
  'notice.failed': 'Impossible d\'archiver les tâches. Rien n\'a été supprimé.',

  'setting.whichTasks': 'Quelles tâches',
  'setting.whereTheyGo': 'Où elles vont',
  'setting.doneMarkers.name': 'Marqueurs de tâche terminée',
  'setting.doneMarkers.desc': 'Caractères de case à cocher signifiant terminé, sans espaces. Par exemple, xX- archive aussi [-].',
  'setting.includeNested.name': 'Archiver les sous-tâches terminées des tâches ouvertes',
  'setting.includeNested.desc': 'Désactivé : une tâche terminée dans une tâche non terminée reste jusqu\'à ce que sa tâche parente soit terminée aussi.',
  'setting.archiveNote.name': 'Note d\'archive',
  'setting.archiveNote.desc': 'Chemin d\'une note qui reçoit les tâches, comme Archive/Tasks.md. Créée si elle n\'existe pas. Laissez vide pour archiver dans la même note.',
  'setting.heading.name': 'Titre de l\'archive',
  'setting.heading.desc': 'Les tâches vont à la fin de cette section, créée à la fin de la note si elle n\'existe pas.',
  'setting.headingLevel.name': 'Niveau du titre',
  'setting.headingLevel.desc': 'Niveau du titre de l\'archive.',
  'setting.headingLevel.option': 'Titre {level}',
  'setting.groupByDate.name': 'Grouper par date',
  'setting.groupByDate.desc': 'Place les tâches sous un titre plus petit portant la date du jour, réutilisé si vous archivez de nouveau le même jour.',
  'setting.dateFormat.name': 'Format de date',
  'setting.dateFormat.desc': 'Pour le titre de date, par exemple YYYY-MM-DD.',
};

export default fr;
