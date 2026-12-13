import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.archiveCompleted': '归档已完成的任务',
  'command.archiveTask': '归档当前任务',

  'notice.openNote': '请先打开一篇笔记。',
  'notice.clickTask': '请先点击任务内部。',
  'notice.alreadyArchived': '该任务已在归档中。',
  'notice.noneSelected': '所选内容中没有已完成的任务。',
  'notice.noneToArchive': '没有可归档的已完成任务。',
  'notice.changed': '归档时笔记发生了变化。笔记中没有删除任何内容；请检查是否有重复，然后再次运行该命令。',
  'notice.changedCopied': '归档时笔记发生了变化。笔记中没有删除任何内容，但任务已复制到“{note}”；请检查是否有重复，然后再次运行该命令。',
  'notice.archived': '已归档的任务：{count}。',
  'notice.archivedTo': '已归档到“{note}”的任务：{count}。',
  'notice.failed': '无法归档任务。没有删除任何内容。',

  'setting.whichTasks': '哪些任务',
  'setting.whereTheyGo': '归档位置',
  'setting.doneMarkers.name': '完成标记',
  'setting.doneMarkers.desc': '表示已完成的复选框字符，不含空格。例如 xX- 也会归档 [-]。',
  'setting.includeNested.name': '归档未完成任务下已完成的子任务',
  'setting.includeNested.desc': '关闭时：未完成任务内已完成的任务会保留，直到其父任务也完成。',
  'setting.archiveNote.name': '归档笔记',
  'setting.archiveNote.desc': '接收任务的笔记路径，例如 Archive/Tasks.md。不存在时会创建。留空则归档到同一篇笔记内。',
  'setting.heading.name': '归档标题',
  'setting.heading.desc': '任务会放在此章节的末尾；若不存在，会在笔记末尾创建。',
  'setting.headingLevel.name': '标题级别',
  'setting.headingLevel.desc': '归档标题的级别。',
  'setting.headingLevel.option': '{level} 级标题',
  'setting.groupByDate.name': '按日期分组',
  'setting.groupByDate.desc': '将任务放在带有今天日期的较小标题下；同一天再次归档时会复用该标题。',
  'setting.dateFormat.name': '日期格式',
  'setting.dateFormat.desc': '用于日期标题，例如 YYYY-MM-DD。',
};

export default zh;
