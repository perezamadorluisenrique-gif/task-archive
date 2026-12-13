import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.archiveCompleted': '완료된 작업 보관',
  'command.archiveTask': '현재 작업 보관',

  'notice.openNote': '먼저 노트를 여세요.',
  'notice.clickTask': '먼저 작업 안을 클릭하세요.',
  'notice.alreadyArchived': '해당 작업은 이미 보관함에 있습니다.',
  'notice.noneSelected': '선택 영역에 완료된 작업이 없습니다.',
  'notice.noneToArchive': '보관할 완료된 작업이 없습니다.',
  'notice.changed': '보관하는 동안 노트가 바뀌었습니다. 노트에서는 아무것도 삭제되지 않았습니다. 중복이 없는지 확인하고 명령을 다시 실행하세요.',
  'notice.changedCopied': '보관하는 동안 노트가 바뀌었습니다. 노트에서는 아무것도 삭제되지 않았지만 작업은 이미 “{note}”에 복사되었습니다. 중복이 없는지 확인하고 명령을 다시 실행하세요.',
  'notice.archived': '보관한 작업: {count}개.',
  'notice.archivedTo': '“{note}”에 보관한 작업: {count}개.',
  'notice.failed': '작업을 보관하지 못했습니다. 아무것도 삭제되지 않았습니다.',

  'setting.whichTasks': '대상 작업',
  'setting.whereTheyGo': '보관 위치',
  'setting.doneMarkers.name': '완료 표시',
  'setting.doneMarkers.desc': '완료를 뜻하는 체크박스 문자(공백 없이). 예를 들어 xX-로 하면 [-]도 보관됩니다.',
  'setting.includeNested.name': '열린 작업의 완료된 하위 작업도 보관',
  'setting.includeNested.desc': '끄면: 완료되지 않은 작업 안의 완료된 작업은 상위 작업도 완료될 때까지 그대로 남습니다.',
  'setting.archiveNote.name': '보관 노트',
  'setting.archiveNote.desc': '작업을 받을 노트의 경로(예: Archive/Tasks.md). 없으면 만들어집니다. 비워 두면 같은 노트 안에 보관합니다.',
  'setting.heading.name': '보관 제목',
  'setting.heading.desc': '작업은 이 섹션 끝에 들어갑니다. 없으면 노트 끝에 만들어집니다.',
  'setting.headingLevel.name': '제목 수준',
  'setting.headingLevel.desc': '보관 제목의 수준.',
  'setting.headingLevel.option': '제목 {level}',
  'setting.groupByDate.name': '날짜별로 묶기',
  'setting.groupByDate.desc': '오늘 날짜가 붙은 더 작은 제목 아래에 작업을 넣습니다. 같은 날 다시 보관하면 그 제목을 재사용합니다.',
  'setting.dateFormat.name': '날짜 형식',
  'setting.dateFormat.desc': '날짜 제목에 사용합니다. 예: YYYY-MM-DD.',
};

export default ko;
