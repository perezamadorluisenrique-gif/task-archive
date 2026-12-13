import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.archiveCompleted': 'Arquivar tarefas concluídas',
  'command.archiveTask': 'Arquivar a tarefa atual',

  'notice.openNote': 'Abra uma nota primeiro.',
  'notice.clickTask': 'Clique primeiro dentro de uma tarefa.',
  'notice.alreadyArchived': 'Essa tarefa já está no arquivo.',
  'notice.noneSelected': 'Nenhuma tarefa concluída na seleção.',
  'notice.noneToArchive': 'Nenhuma tarefa concluída para arquivar.',
  'notice.changed': 'A nota mudou durante o arquivamento. Nada foi removido dela; verifique se há duplicatas e execute o comando de novo.',
  'notice.changedCopied': 'A nota mudou durante o arquivamento. Nada foi removido dela, mas as tarefas já tinham sido copiadas para "{note}"; verifique se há duplicatas e execute o comando de novo.',
  'notice.archived': 'Tarefas arquivadas: {count}.',
  'notice.archivedTo': 'Tarefas arquivadas em "{note}": {count}.',
  'notice.failed': 'Não foi possível arquivar as tarefas. Nada foi removido.',

  'setting.whichTasks': 'Quais tarefas',
  'setting.whereTheyGo': 'Para onde vão',
  'setting.doneMarkers.name': 'Marcadores de concluído',
  'setting.doneMarkers.desc': 'Caracteres da caixa de seleção que significam concluído, sem espaços. Por exemplo, xX- também arquiva [-].',
  'setting.includeNested.name': 'Arquivar subtarefas concluídas de tarefas abertas',
  'setting.includeNested.desc': 'Desativado: uma tarefa concluída dentro de uma não concluída fica até que a tarefa pai também seja concluída.',
  'setting.archiveNote.name': 'Nota de arquivo',
  'setting.archiveNote.desc': 'Caminho de uma nota que recebe as tarefas, como Archive/Tasks.md. Criada se não existir. Deixe vazio para arquivar na própria nota.',
  'setting.heading.name': 'Título do arquivo',
  'setting.heading.desc': 'As tarefas vão para o fim desta seção, criada no fim da nota se não existir.',
  'setting.headingLevel.name': 'Nível do título',
  'setting.headingLevel.desc': 'Nível do título do arquivo.',
  'setting.headingLevel.option': 'Título {level}',
  'setting.groupByDate.name': 'Agrupar por data',
  'setting.groupByDate.desc': 'Coloca as tarefas sob um título menor com a data de hoje, reutilizado se você arquivar de novo no mesmo dia.',
  'setting.dateFormat.name': 'Formato de data',
  'setting.dateFormat.desc': 'Para o título de data, por exemplo YYYY-MM-DD.',
};

export default ptBR;
