export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// 프로필과 링크는 여기서 수정하세요.
export const profile: Profile = {
  name: "유수현",
  bio: "개발자(고졸개백수)",
  image: "/profile.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/duck0919" },
    { id: "blog", title: "블로그", url: "https://velog.io" },
    { id: "instagram", title: "Instagram", url: "https://www.instagram.com/3.0__1.0/" },
  ],
};
