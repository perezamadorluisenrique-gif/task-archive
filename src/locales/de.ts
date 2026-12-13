import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.archiveCompleted': 'Erledigte Aufgaben archivieren',
  'command.archiveTask': 'Aktuelle Aufgabe archivieren',

  'notice.openNote': 'Öffne zuerst eine Notiz.',
  'notice.clickTask': 'Klicke zuerst in eine Aufgabe.',
  'notice.alreadyArchived': 'Diese Aufgabe ist bereits im Archiv.',
  'notice.noneSelected': 'Keine erledigten Aufgaben in der Auswahl.',
  'notice.noneToArchive': 'Keine erledigten Aufgaben zum Archivieren.',
  'notice.changed': 'Die Notiz hat sich beim Archivieren geändert. Es wurde nichts daraus entfernt; prüfe auf Duplikate und führe den Befehl erneut aus.',
  'notice.changedCopied': 'Die Notiz hat sich beim Archivieren geändert. Es wurde nichts daraus entfernt, aber die Aufgaben waren bereits nach „{note}“ kopiert; prüfe auf Duplikate und führe den Befehl erneut aus.',
  'notice.archived': 'Archivierte Aufgaben: {count}.',
  'notice.archivedTo': 'Nach „{note}“ archivierte Aufgaben: {count}.',
  'notice.failed': 'Die Aufgaben konnten nicht archiviert werden. Es wurde nichts entfernt.',

  'setting.whichTasks': 'Welche Aufgaben',
  'setting.whereTheyGo': 'Wohin sie kommen',
  'setting.doneMarkers.name': 'Erledigt-Markierungen',
  'setting.doneMarkers.desc': 'Kästchenzeichen, die „erledigt“ bedeuten, ohne Leerzeichen. Mit xX- wird zum Beispiel auch [-] archiviert.',
  'setting.includeNested.name': 'Erledigte Unteraufgaben offener Aufgaben archivieren',
  'setting.includeNested.desc': 'Aus: Eine erledigte Aufgabe in einer unerledigten bleibt, bis auch die übergeordnete erledigt ist.',
  'setting.archiveNote.name': 'Archivnotiz',
  'setting.archiveNote.desc': 'Pfad einer Notiz, die die Aufgaben aufnimmt, etwa Archive/Tasks.md. Wird bei Bedarf erstellt. Leer lassen, um in derselben Notiz zu archivieren.',
  'setting.heading.name': 'Archivüberschrift',
  'setting.heading.desc': 'Die Aufgaben kommen ans Ende dieses Abschnitts, der bei Bedarf am Ende der Notiz erstellt wird.',
  'setting.headingLevel.name': 'Überschriftenebene',
  'setting.headingLevel.desc': 'Ebene der Archivüberschrift.',
  'setting.headingLevel.option': 'Überschrift {level}',
  'setting.groupByDate.name': 'Nach Datum gruppieren',
  'setting.groupByDate.desc': 'Legt die Aufgaben unter eine kleinere Überschrift mit dem heutigen Datum, die beim erneuten Archivieren am selben Tag wiederverwendet wird.',
  'setting.dateFormat.name': 'Datumsformat',
  'setting.dateFormat.desc': 'Für die Datumsüberschrift, zum Beispiel YYYY-MM-DD.',
};

export default de;
