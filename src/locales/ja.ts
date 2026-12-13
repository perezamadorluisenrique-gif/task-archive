import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.archiveCompleted': '完了したタスクをアーカイブ',
  'command.archiveTask': '現在のタスクをアーカイブ',

  'notice.openNote': '先にノートを開いてください。',
  'notice.clickTask': '先にタスクの中をクリックしてください。',
  'notice.alreadyArchived': 'そのタスクはすでにアーカイブ内にあります。',
  'notice.noneSelected': '選択範囲に完了したタスクはありません。',
  'notice.noneToArchive': 'アーカイブする完了済みタスクはありません。',
  'notice.changed': 'アーカイブ中にノートが変更されました。ノートからは何も削除されていません。重複がないか確認して、もう一度コマンドを実行してください。',
  'notice.changedCopied': 'アーカイブ中にノートが変更されました。ノートからは何も削除されていませんが、タスクはすでに「{note}」にコピーされています。重複がないか確認して、もう一度コマンドを実行してください。',
  'notice.archived': 'アーカイブしたタスク: {count} 件。',
  'notice.archivedTo': '「{note}」にアーカイブしたタスク: {count} 件。',
  'notice.failed': 'タスクをアーカイブできませんでした。何も削除されていません。',

  'setting.whichTasks': '対象のタスク',
  'setting.whereTheyGo': '保存先',
  'setting.doneMarkers.name': '完了マーカー',
  'setting.doneMarkers.desc': '完了を表すチェックボックスの文字（スペースなし）。たとえば xX- なら [-] もアーカイブされます。',
  'setting.includeNested.name': '未完了タスクの完了済みサブタスクもアーカイブ',
  'setting.includeNested.desc': 'オフの場合: 未完了タスクの中の完了済みタスクは、親も完了するまでそのまま残ります。',
  'setting.archiveNote.name': 'アーカイブ用ノート',
  'setting.archiveNote.desc': 'タスクを受け取るノートのパス（例: Archive/Tasks.md）。存在しない場合は作成されます。空のままにすると同じノート内にアーカイブします。',
  'setting.heading.name': 'アーカイブの見出し',
  'setting.heading.desc': 'タスクはこのセクションの末尾に追加されます。なければノートの末尾に作成されます。',
  'setting.headingLevel.name': '見出しのレベル',
  'setting.headingLevel.desc': 'アーカイブ見出しのレベル。',
  'setting.headingLevel.option': '見出し {level}',
  'setting.groupByDate.name': '日付でグループ化',
  'setting.groupByDate.desc': '今日の日付の小さい見出しの下にタスクを置きます。同じ日に再度アーカイブすると、その見出しが再利用されます。',
  'setting.dateFormat.name': '日付の形式',
  'setting.dateFormat.desc': '日付の見出しに使います。例: YYYY-MM-DD。',
};

export default ja;
