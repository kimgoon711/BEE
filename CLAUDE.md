# 작업 규칙 (BEE)

- 사용자가 수정을 요청하면, 고친 뒤 **main 브랜치에 바로 커밋하고 push**한다. 풀 리퀘스트는 만들지 않는다. (사용자가 허락함)
- 이 저장소는 GitHub Pages(main, / root)로 배포된다: https://kimgoon711.github.io/BEE/
- 앱을 고칠 때마다 `sw.js`의 `VERSION`을 올린다 (예: v1 → v2). 그래야 패드에 새 버전이 퍼진다.
- 기록은 각 기기의 localStorage(`bee.apiary.v1`)에 저장된다. 저장 형식을 바꿀 때는 예전 데이터와 백업 파일을 계속 읽을 수 있게 한다.
- 사용자에게는 쉬운 한국어로 설명한다.
- 수정해서 올릴 때마다 답변에 사이트 링크(https://kimgoon711.github.io/BEE/)를 꼭 함께 준다.
