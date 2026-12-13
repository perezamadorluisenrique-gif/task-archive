import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.archiveCompleted': 'Archivar las tareas completadas',
  'command.archiveTask': 'Archivar la tarea actual',

  'notice.openNote': 'Abre primero una nota.',
  'notice.clickTask': 'Haz clic primero dentro de una tarea.',
  'notice.alreadyArchived': 'Esa tarea ya está en el archivo.',
  'notice.noneSelected': 'No hay tareas completadas en la selección.',
  'notice.noneToArchive': 'No hay tareas completadas que archivar.',
  'notice.changed': 'La nota cambió mientras se archivaba. No se eliminó nada de ella; comprueba si hay duplicados y vuelve a ejecutar el comando.',
  'notice.changedCopied': 'La nota cambió mientras se archivaba. No se eliminó nada de ella, pero las tareas ya se habían copiado a «{note}»; comprueba si hay duplicados y vuelve a ejecutar el comando.',
  'notice.archived': 'Tareas archivadas: {count}.',
  'notice.archivedTo': 'Tareas archivadas en «{note}»: {count}.',
  'notice.failed': 'No se pudieron archivar las tareas. No se eliminó nada.',

  'setting.whichTasks': 'Qué tareas',
  'setting.whereTheyGo': 'Adónde van',
  'setting.doneMarkers.name': 'Marcas de terminado',
  'setting.doneMarkers.desc': 'Caracteres de la casilla que significan terminado, sin espacios. Por ejemplo, xX- también archiva [-].',
  'setting.includeNested.name': 'Archivar subtareas terminadas de tareas abiertas',
  'setting.includeNested.desc': 'Desactivado: una tarea terminada dentro de una sin terminar se queda hasta que su tarea padre también termine.',
  'setting.archiveNote.name': 'Nota de archivo',
  'setting.archiveNote.desc': 'Ruta de la nota que recibe las tareas, como Archive/Tasks.md. Se crea si no existe. Déjalo vacío para archivar dentro de la misma nota.',
  'setting.heading.name': 'Encabezado del archivo',
  'setting.heading.desc': 'Las tareas van al final de esta sección, que se crea al final de la nota si no existe.',
  'setting.headingLevel.name': 'Nivel del encabezado',
  'setting.headingLevel.desc': 'Nivel del encabezado del archivo.',
  'setting.headingLevel.option': 'Encabezado {level}',
  'setting.groupByDate.name': 'Agrupar por fecha',
  'setting.groupByDate.desc': 'Coloca las tareas bajo un encabezado menor con la fecha de hoy, que se reutiliza si archivas de nuevo el mismo día.',
  'setting.dateFormat.name': 'Formato de fecha',
  'setting.dateFormat.desc': 'Para el encabezado de fecha, por ejemplo YYYY-MM-DD.',
};

export default es;
