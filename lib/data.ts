export type PortfolioData = {
  name: string;
  headline: string;
  role: string;
  skills: string[];
  projects: {
    title: string;
    description: string;
    tech: string[];
    link?: string;
  }[];
  contacts: {
    email: string;
    github: string;
    blogOrLinkedIn: string;
  };
};

export const portfolioData: PortfolioData = {
  name: "[ 이름 ]",
  headline:
    "안녕하세요! 사용자 경험을 설계하는 프론트엔드 개발자 [ 이름 ]입니다.",
  role: "컴퓨터공학과 학생 / 주니어 개발자",
  skills: ["TypeScript", "React", "Next.js", "Firebase"],
  projects: [
    {
      title: "[ 프로젝트명 1 ]",
      description:
        "프로젝트의 핵심 문제를 해결한 기능 중심 웹앱입니다. 사용자 흐름과 성능 최적화에 집중했습니다.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"]
    },
    {
      title: "[ 프로젝트명 2 ]",
      description:
        "실시간 데이터 처리와 직관적인 UI를 결합한 서비스입니다. 반응형 인터페이스와 유지보수성을 강화했습니다.",
      tech: ["React", "Firebase", "Framer Motion"]
    }
  ],
  contacts: {
    email: "[ 이메일 주소 ]",
    github: "[ 깃허브 링크 ]",
    blogOrLinkedIn: "[ 링크 ]"
  }
};
