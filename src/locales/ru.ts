import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'command.archiveCompleted': 'Архивировать выполненные задачи',
  'command.archiveTask': 'Архивировать текущую задачу',

  'notice.openNote': 'Сначала откройте заметку.',
  'notice.clickTask': 'Сначала щёлкните внутри задачи.',
  'notice.alreadyArchived': 'Эта задача уже в архиве.',
  'notice.noneSelected': 'В выделенном нет выполненных задач.',
  'notice.noneToArchive': 'Нет выполненных задач для архивации.',
  'notice.changed': 'Заметка изменилась во время архивации. Из неё ничего не удалено; проверьте дубликаты и запустите команду снова.',
  'notice.changedCopied': 'Заметка изменилась во время архивации. Из неё ничего не удалено, но задачи уже скопированы в «{note}»; проверьте дубликаты и запустите команду снова.',
  'notice.archived': 'Архивировано задач: {count}.',
  'notice.archivedTo': 'Архивировано в «{note}» задач: {count}.',
  'notice.failed': 'Не удалось архивировать задачи. Ничего не удалено.',

  'setting.whichTasks': 'Какие задачи',
  'setting.whereTheyGo': 'Куда они попадают',
  'setting.doneMarkers.name': 'Маркеры завершения',
  'setting.doneMarkers.desc': 'Символы флажка, означающие «выполнено», без пробелов. Например, xX- архивирует и [-].',
  'setting.includeNested.name': 'Архивировать выполненные подзадачи открытых задач',
  'setting.includeNested.desc': 'Выкл.: выполненная задача внутри невыполненной остаётся, пока не будет выполнена и родительская.',
  'setting.archiveNote.name': 'Заметка-архив',
  'setting.archiveNote.desc': 'Путь к заметке, куда попадают задачи, например Archive/Tasks.md. Создаётся, если её нет. Оставьте пустым, чтобы архивировать в той же заметке.',
  'setting.heading.name': 'Заголовок архива',
  'setting.heading.desc': 'Задачи добавляются в конец этого раздела; если его нет, он создаётся в конце заметки.',
  'setting.headingLevel.name': 'Уровень заголовка',
  'setting.headingLevel.desc': 'Уровень заголовка архива.',
  'setting.headingLevel.option': 'Заголовок {level}',
  'setting.groupByDate.name': 'Группировать по дате',
  'setting.groupByDate.desc': 'Помещает задачи под заголовок поменьше с сегодняшней датой; при повторной архивации в тот же день он используется снова.',
  'setting.dateFormat.name': 'Формат даты',
  'setting.dateFormat.desc': 'Для заголовка с датой, например YYYY-MM-DD.',
};

export default ru;
