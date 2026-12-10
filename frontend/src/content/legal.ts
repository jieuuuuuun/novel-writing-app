import type { Locale } from "@/i18n/messages";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalDocument {
  title: string;
  effectiveDate?: string;
  intro: string;
  sections: LegalSection[];
}

export type LegalDocumentKind = "privacy" | "terms" | "account-deletion";

const privacyDocuments: Record<Locale, LegalDocument> = {
  ko: {
    title: "개인정보처리방침",
    effectiveDate: "2026년 11월 16일",
    intro:
      "아크노트는 웹소설 창작을 위한 작품 기획·집필 공간입니다. 이 문서는 아크노트가 실제로 어떤 정보를 받아 저장하고, 왜 쓰며, 계정을 삭제하면 어떻게 되는지를 안내합니다.",
    sections: [
      {
        heading: "1. 개인정보처리방침 안내",
        paragraphs: [
          "아크노트는 Google 계정으로 로그인한 사용자가 자신의 작품과 원고를 관리할 수 있도록 서비스를 제공합니다.",
          "아래에 적은 내용은 현재 서비스 코드와 운영 방식을 기준으로 합니다. 실제로 쓰지 않는 기능이나 수집하지 않는 정보는 이 문서에 넣지 않았습니다.",
        ],
      },
      {
        heading: "2. 수집하는 개인정보",
        paragraphs: [
          "아크노트는 별도의 아이디와 비밀번호를 만들지 않습니다. 로그인은 Google 계정으로만 합니다.",
          "Google 로그인 과정에서 아크노트가 받아 저장하는 정보는 다음과 같습니다.",
        ],
        bullets: [
          "이름 (Google 프로필에 있는 이름)",
          "이메일 주소",
          "Google 계정 식별 정보 (Google 사용자 ID)",
        ],
      },
      {
        heading: "Google에서 받지 않는 정보",
        paragraphs: [
          "Google이 제공하는 프로필 사진이나 Google 로그인 토큰은 아크노트 서버에 저장하지 않습니다.",
          "로그인이 끝나면 아크노트는 서비스 안에서 계정을 구분하기 위한 식별 번호와, 계정이 만들어진 시각·최근 갱신 시각을 함께 보관합니다. 이 값은 Google에서 받아 오는 정보가 아니라 서비스가 계정 운영을 위해 만듭니다.",
        ],
      },
      {
        heading: "3. 개인정보 이용 목적",
        paragraphs: ["위 정보는 다음 목적으로만 사용합니다."],
        bullets: [
          "사용자를 식별하고 로그인 상태를 유지하기 위해",
          "작품과 작성 데이터를 계정별로 나누어 보여 주기 위해",
          "설정 화면에서 계정 정보를 확인하고, 로그아웃과 계정 삭제를 처리하기 위해",
        ],
      },
      {
        heading: "사용하지 않는 목적",
        paragraphs: [
          "아크노트는 현재 광고, 결제, 유료 구독, AI 생성, 이용 행태 분석 SDK를 사용하지 않습니다. 수집한 정보를 광고나 마케팅에 쓰지 않습니다.",
        ],
      },
      {
        heading: "4. 사용자가 작성하는 콘텐츠",
        paragraphs: [
          "Google 로그인 정보와 별개로, 서비스를 쓰면서 직접 입력한 내용은 서버에 저장됩니다. 여기에는 다음이 포함될 수 있습니다.",
        ],
        bullets: [
          "작품 제목·부제 등 작품 정보",
          "작품 기획",
          "등장인물, 인물 프로필, 직접 추가한 항목",
          "관계도",
          "세계관",
          "시놉시스와 그 버전",
          "회차 제목과 본문",
        ],
      },
      {
        heading: "작성 콘텐츠의 범위",
        paragraphs: [
          "이 내용은 로그인한 본인 계정에서만 다룹니다. 다른 사용자에게 공개하거나 공유하는 기능은 현재 없습니다. 아크노트는 현재 파일 업로드 기능도 제공하지 않습니다.",
        ],
      },
      {
        heading: "5. 개인정보 보관 기간",
        paragraphs: [
          "계정과 작성 데이터는 아크노트 계정을 유지하는 동안 보관합니다.",
          "계정을 삭제하면 해당 계정의 아크노트 계정 정보와 연결된 작품 데이터를 삭제합니다.",
          "호스팅 환경의 백업이나 시스템 로그가 얼마나 남는지는 이 문서에서 기간을 단정하지 않습니다.",
        ],
      },
      {
        heading: "6. 개인정보 삭제",
        paragraphs: [
          "설정 화면의 계정 삭제를 통해 아크노트 계정과 관련 데이터를 삭제할 수 있습니다.",
          "이 삭제는 아크노트 안의 계정과 작품 데이터에 해당합니다. Google 계정 자체는 삭제되지 않습니다.",
          "같은 Google 계정으로 다시 로그인하면 아크노트에는 새 계정이 만들어질 수 있습니다.",
        ],
      },
      {
        heading: "7. 제3자 서비스",
        paragraphs: ["아크노트 제공을 위해 아래 서비스를 사용합니다."],
        bullets: [
          "Google: 로그인 인증",
          "Vercel: 웹 화면 호스팅",
          "Railway: API와 데이터베이스 호스팅",
        ],
      },
      {
        heading: "제3자 처리의 범위",
        paragraphs: [
          "각 서비스는 위 역할을 수행하는 범위에서 데이터를 처리할 수 있습니다. 아크노트는 이 문서에 적지 않은 광고 네트워크나 분석 SDK를 사용하지 않습니다.",
        ],
      },
      {
        heading: "8. 쿠키",
        paragraphs: [
          "로그인이 끝나면 브라우저에 access_token 쿠키를 둡니다. 이 쿠키는 로그인 상태를 확인하기 위한 인증 정보이며, 웹 페이지의 스크립트에서 읽지 못하도록 httpOnly로 설정합니다.",
          "아크노트는 사용자가 선택한 화면 언어를 유지하기 위해 arcnote_locale 쿠키를 사용합니다. 저장 값은 ko 또는 en이며, 현재 구현 기준으로 최대 1년 동안 유지됩니다. 이 쿠키는 인증 정보가 아니며, 광고나 이용 행태 추적용이 아닙니다.",
          "광고나 이용 행태를 추적하기 위한 쿠키는 사용하지 않습니다. 아크노트는 브라우저의 localStorage에 로그인 토큰을 저장하지 않습니다.",
        ],
      },
      {
        heading: "9. 이용자의 권리",
        paragraphs: ["아크노트에서 현재 직접 할 수 있는 일은 다음과 같습니다."],
        bullets: [
          "설정 화면에서 이름, 이메일, 로그인 방식 확인",
          "로그아웃",
          "계정 삭제",
        ],
      },
      {
        heading: "10. 아동",
        paragraphs: [
          "아크노트는 현재 별도의 나이 확인 절차를 두지 않습니다. 보호자가 필요하다고 판단하면 서비스 이용을 함께 살펴 주시기 바랍니다.",
        ],
      },
      {
        heading: "11. 개인정보처리방침 변경",
        paragraphs: [
          "서비스가 바뀌면 이 문서도 함께 바뀔 수 있습니다. 중요한 내용이 바뀌면 서비스 안이나 이 페이지를 통해 안내하겠습니다.",
        ],
      },
      {
        heading: "12. 운영자와 문의",
        paragraphs: [
          "아크노트의 운영자/개발자는 JE Dev Studio입니다. 개인정보 처리에 관한 문의는 아래 이메일로 보내 주세요.",
        ],
        bullets: [
          "운영자/개발자: JE Dev Studio",
          "개인정보 관련 문의: jedevstudio1@gmail.com",
        ],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    effectiveDate: "November 16, 2026",
    intro:
      "ArcNote is a planning and writing space for web novels. This document explains what information ArcNote actually receives and stores, why it is used, and what happens when an account is deleted.",
    sections: [
      {
        heading: "1. About this Privacy Policy",
        paragraphs: [
          "ArcNote provides a service that lets users signed in with a Google account manage their own works and manuscripts.",
          "The statements below are based on the current service code and operations. Features that are not actually used, and information that is not collected, are not included in this document.",
        ],
      },
      {
        heading: "2. Personal information we collect",
        paragraphs: [
          "ArcNote does not create a separate username and password. Sign-in is available only through a Google account.",
          "During Google sign-in, ArcNote receives and stores the following information:",
        ],
        bullets: [
          "Name (the name on the Google profile)",
          "Email address",
          "Google account identifier (Google user ID)",
        ],
      },
      {
        heading: "Information we do not receive from Google",
        paragraphs: [
          "ArcNote does not store Google profile photos or Google sign-in tokens on its servers.",
          "After sign-in, ArcNote also keeps an internal identifier used to distinguish accounts in the service, along with the time the account was created and last updated. These values are not received from Google; the service creates them for account operations.",
        ],
      },
      {
        heading: "3. Purposes of use",
        paragraphs: ["The information above is used only for the following purposes:"],
        bullets: [
          "To identify users and maintain a signed-in session",
          "To show works and writing data separately for each account",
          "To show account details on the settings screen and handle sign-out and account deletion",
        ],
      },
      {
        heading: "Purposes we do not use",
        paragraphs: [
          "ArcNote does not currently use advertising, payments, paid subscriptions, AI generation, or analytics SDKs for usage behavior. Collected information is not used for advertising or marketing.",
        ],
      },
      {
        heading: "4. Content entered by users",
        paragraphs: [
          "Separate from Google sign-in information, content that users enter while using the service is stored on the server. This may include the following:",
        ],
        bullets: [
          "Work information such as titles and subtitles",
          "Work planning",
          "Characters, character profiles, and custom fields added by the user",
          "Relationship maps",
          "Worldbuilding",
          "Synopses and their versions",
          "Episode titles and body text",
        ],
      },
      {
        heading: "Scope of user content",
        paragraphs: [
          "This content is handled only within the signed-in user's own account. There is currently no feature to publish or share it with other users. ArcNote also does not currently provide file upload.",
        ],
      },
      {
        heading: "5. Retention period",
        paragraphs: [
          "Account and writing data are retained while the ArcNote account remains active.",
          "When an account is deleted, the ArcNote account information for that account and the related work data are deleted.",
          "This document does not specify how long hosting backups or system logs may remain.",
        ],
      },
      {
        heading: "6. Deletion of personal information",
        paragraphs: [
          "You can delete your ArcNote account and related data through account deletion on the settings screen.",
          "This deletion applies to the account and work data inside ArcNote. The Google account itself is not deleted.",
          "If you sign in again with the same Google account, a new ArcNote account may be created.",
        ],
      },
      {
        heading: "7. Third-party services",
        paragraphs: ["ArcNote uses the following services to provide the product:"],
        bullets: [
          "Google: sign-in authentication",
          "Vercel: web hosting",
          "Railway: API and database hosting",
        ],
      },
      {
        heading: "Scope of third-party processing",
        paragraphs: [
          "Each service may process data within the scope needed for the role above. ArcNote does not use advertising networks or analytics SDKs that are not listed in this document.",
        ],
      },
      {
        heading: "8. Cookies",
        paragraphs: [
          "After sign-in, the browser stores an access_token cookie. This cookie is authentication information used to check the signed-in session, and it is set as httpOnly so scripts on the web page cannot read it.",
          "ArcNote uses an arcnote_locale cookie to remember the interface language you selected. The stored value is ko or en, and under the current implementation it is kept for up to 1 year. This cookie is not authentication information and is not used for advertising or tracking usage behavior.",
          "ArcNote does not use cookies for advertising or tracking usage behavior. ArcNote does not store sign-in tokens in the browser's localStorage.",
        ],
      },
      {
        heading: "9. Your rights",
        paragraphs: ["In ArcNote, you can currently do the following yourself:"],
        bullets: [
          "Check your name, email, and sign-in method on the settings screen",
          "Sign out",
          "Delete your account",
        ],
      },
      {
        heading: "10. Children",
        paragraphs: [
          "ArcNote does not currently use a separate age-verification process. If a guardian believes it is necessary, please review use of the service together.",
        ],
      },
      {
        heading: "11. Changes to this Privacy Policy",
        paragraphs: [
          "If the service changes, this document may change as well. If important details change, we will provide notice in the service or on this page.",
        ],
      },
      {
        heading: "12. Operator and contact",
        paragraphs: [
          "The operator/developer of ArcNote is JE Dev Studio. For inquiries about personal information processing, please email the address below.",
        ],
        bullets: [
          "Operator/developer: JE Dev Studio",
          "Privacy inquiries: jedevstudio1@gmail.com",
        ],
      },
    ],
  },
};

const termsDocuments: Record<Locale, LegalDocument> = {
  ko: {
    title: "이용약관",
    effectiveDate: "2026년 11월 16일",
    intro:
      "이 약관은 아크노트 서비스를 이용하는 사람과 아크노트 사이의 기본 약속을 안내합니다. 현재 실제로 제공하는 기능을 기준으로 작성했습니다.",
    sections: [
      {
        heading: "1. 목적",
        paragraphs: [
          "아크노트는 웹소설과 창작 작품의 기획과 집필을 돕는 서비스입니다.",
          "사용자는 자신의 작품을 한곳에서 정리하고, 회차를 이어서 쓸 수 있습니다.",
        ],
      },
      {
        heading: "2. 계정",
        paragraphs: [
          "아크노트는 Google 계정으로 로그인합니다. 별도의 비밀번호를 만들지 않습니다.",
          "본인 Google 계정의 관리 책임은 사용자에게 있습니다.",
          "설정 화면에서 로그아웃하거나 아크노트 계정을 삭제할 수 있습니다.",
        ],
      },
      {
        heading: "3. 서비스 내용",
        paragraphs: ["현재 아크노트가 제공하는 기능은 다음과 같습니다."],
        bullets: [
          "작품 관리",
          "작품 기획",
          "등장인물",
          "관계도",
          "세계관",
          "시놉시스 버전 관리",
          "회차 작성·관리",
          "집필 화면의 참고 패널",
        ],
      },
      {
        heading: "현재 제공하지 않는 기능",
        paragraphs: [
          "통계, 자료실, AI 생성, 결제, 광고, 다른 사용자와의 공개·공유 기능은 현재 제공하지 않습니다.",
        ],
      },
      {
        heading: "4. 사용자 콘텐츠",
        paragraphs: [
          "사용자가 작성한 작품과 원고의 권리는 사용자에게 있습니다.",
          "아크노트는 서비스를 제공하기 위해 그 내용을 저장하고 처리할 뿐, 작품을 가져가거나 마음대로 쓰지 않습니다.",
        ],
      },
      {
        heading: "5. 금지 행위",
        paragraphs: ["다음 행위는 하지 말아 주세요."],
        bullets: [
          "타인의 권리를 침해하는 행위",
          "서비스에 대한 공격이나 비정상 접근",
          "악성 코드의 유포",
          "서비스 운영을 방해하는 행위",
          "법령을 위반하는 행위",
        ],
      },
      {
        heading: "6. 서비스 변경과 중단",
        paragraphs: [
          "점검, 장애, 운영상 필요에 따라 서비스가 잠시 바뀌거나 중단될 수 있습니다. 가능한 범위에서 안정적으로 서비스를 이어 가겠습니다.",
        ],
      },
      {
        heading: "7. 데이터 보관",
        paragraphs: [
          "아크노트는 작성한 내용을 서버에 저장합니다. 다만 별도의 내보내기나 외부 백업 기능은 현재 제공하지 않습니다.",
          "중요한 원고는 사용자도 따로 보관해 두시기를 권합니다. 그렇다고 해서 아크노트가 데이터를 소홀히 다룬다는 뜻은 아닙니다.",
        ],
      },
      {
        heading: "8. 계정 삭제",
        paragraphs: [
          "계정을 삭제하면 아크노트에 저장된 작품과 관련 데이터가 삭제되며, 다시 되돌리기 어려울 수 있습니다.",
          "이 삭제는 아크노트 안의 계정과 작성 데이터에 해당합니다. Google 계정 자체는 삭제되지 않습니다.",
        ],
      },
      {
        heading: "9. 책임의 범위",
        paragraphs: [
          "아크노트는 서비스를 안정적으로 제공하기 위해 노력합니다.",
          "다만 네트워크 장애, 기기 문제, 불가피한 중단처럼 아크노트가 모두 통제하기 어려운 사정으로 생긴 손해까지 아크노트가 떠안는 것은 아닙니다. 고의나 중대한 과실까지 책임을 지지 않겠다는 뜻은 아닙니다.",
        ],
      },
      {
        heading: "10. 약관 변경",
        paragraphs: [
          "필요하면 이 약관을 바꿀 수 있습니다. 중요한 변경은 서비스 안이나 이 페이지를 통해 안내하겠습니다.",
        ],
      },
      {
        heading: "11. 운영자와 문의",
        paragraphs: [
          "아크노트 서비스의 운영자는 JE Dev Studio입니다. 이용과 관련한 문의는 아래 이메일로 보내 주세요.",
        ],
        bullets: [
          "서비스 운영자: JE Dev Studio",
          "문의: jedevstudio1@gmail.com",
        ],
      },
    ],
  },
  en: {
    title: "Terms of Service",
    effectiveDate: "November 16, 2026",
    intro:
      "These terms describe the basic agreement between people who use ArcNote and ArcNote. They are written based on the features that are actually provided today.",
    sections: [
      {
        heading: "1. Purpose",
        paragraphs: [
          "ArcNote is a service that helps with planning and writing web novels and creative works.",
          "Users can organize their works in one place and continue writing episodes.",
        ],
      },
      {
        heading: "2. Accounts",
        paragraphs: [
          "ArcNote uses Google account sign-in. It does not create a separate password.",
          "Users are responsible for managing their own Google accounts.",
          "You can sign out or delete your ArcNote account from the settings screen.",
        ],
      },
      {
        heading: "3. Service features",
        paragraphs: ["ArcNote currently provides the following features:"],
        bullets: [
          "Work management",
          "Work planning",
          "Characters",
          "Relationship maps",
          "Worldbuilding",
          "Synopsis version management",
          "Episode writing and management",
          "Reference panel on the writing screen",
        ],
      },
      {
        heading: "Features not currently provided",
        paragraphs: [
          "Statistics, a library, AI generation, payments, advertising, and publishing or sharing with other users are not currently provided.",
        ],
      },
      {
        heading: "4. User content",
        paragraphs: [
          "Rights in works and manuscripts created by users belong to those users.",
          "ArcNote stores and processes that content only to provide the service. It does not take ownership of works or use them freely.",
        ],
      },
      {
        heading: "5. Prohibited conduct",
        paragraphs: ["Please do not do the following:"],
        bullets: [
          "Infringing the rights of others",
          "Attacks on the service or abnormal access",
          "Distributing malware",
          "Interfering with service operations",
          "Violating applicable laws",
        ],
      },
      {
        heading: "6. Changes and interruptions",
        paragraphs: [
          "The service may temporarily change or be interrupted for maintenance, outages, or operational needs. We will continue the service as stably as reasonably possible.",
        ],
      },
      {
        heading: "7. Data storage",
        paragraphs: [
          "ArcNote stores written content on its servers. However, separate export or external backup features are not currently provided.",
          "We recommend that users also keep important manuscripts on their own. This does not mean ArcNote treats data carelessly.",
        ],
      },
      {
        heading: "8. Account deletion",
        paragraphs: [
          "If you delete your account, works and related data stored in ArcNote are deleted and may be difficult to restore.",
          "This deletion applies to the account and writing data inside ArcNote. The Google account itself is not deleted.",
        ],
      },
      {
        heading: "9. Scope of responsibility",
        paragraphs: [
          "ArcNote works to provide the service stably.",
          "However, ArcNote does not assume responsibility for every loss caused by circumstances it cannot fully control, such as network failures, device problems, or unavoidable interruptions. This does not mean ArcNote refuses responsibility for intentional misconduct or gross negligence.",
        ],
      },
      {
        heading: "10. Changes to these terms",
        paragraphs: [
          "These terms may be changed when needed. Important changes will be announced in the service or on this page.",
        ],
      },
      {
        heading: "11. Operator and contact",
        paragraphs: [
          "The operator of the ArcNote service is JE Dev Studio. For questions about using the service, please email the address below.",
        ],
        bullets: [
          "Service operator: JE Dev Studio",
          "Contact: jedevstudio1@gmail.com",
        ],
      },
    ],
  },
};

const accountDeletionDocuments: Record<Locale, LegalDocument> = {
  ko: {
    title: "계정 삭제 안내",
    intro:
      "아크노트 계정은 앱/웹의 설정 → 계정 삭제에서 직접 삭제할 수 있습니다.",
    sections: [
      {
        heading: "삭제되는 데이터",
        paragraphs: [
          "계정을 삭제하면 아크노트에 저장된 관련 데이터가 삭제됩니다. 여기에는 다음이 포함됩니다.",
        ],
        bullets: [
          "아크노트 계정 정보",
          "작성한 작품",
          "작품 기획",
          "등장인물",
          "관계도",
          "세계관",
          "시놉시스",
          "회차 및 본문",
        ],
      },
      {
        heading: "Google 계정",
        paragraphs: [
          "Google 계정 자체는 삭제되지 않습니다.",
          "같은 Google 계정으로 다시 로그인하면 새 아크노트 계정이 생성될 수 있습니다.",
        ],
      },
      {
        heading: "문의",
        paragraphs: [
          "로그인할 수 없거나 계정 삭제에 문제가 있는 경우 아래 이메일로 문의할 수 있습니다.",
        ],
        bullets: ["jedevstudio1@gmail.com"],
      },
    ],
  },
  en: {
    title: "Account Deletion Guide",
    intro:
      "You can delete your ArcNote account yourself from Settings → Delete account in the app or on the web.",
    sections: [
      {
        heading: "Data that is deleted",
        paragraphs: [
          "When you delete your account, related data stored in ArcNote is deleted. This includes the following:",
        ],
        bullets: [
          "ArcNote account information",
          "Works you created",
          "Work planning",
          "Characters",
          "Relationship maps",
          "Worldbuilding",
          "Synopses",
          "Episodes and body text",
        ],
      },
      {
        heading: "Google account",
        paragraphs: [
          "The Google account itself is not deleted.",
          "If you sign in again with the same Google account, a new ArcNote account may be created.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "If you cannot sign in or have a problem deleting your account, you can contact the email address below.",
        ],
        bullets: ["jedevstudio1@gmail.com"],
      },
    ],
  },
};

const legalDocumentsByKind: Record<
  LegalDocumentKind,
  Record<Locale, LegalDocument>
> = {
  privacy: privacyDocuments,
  terms: termsDocuments,
  "account-deletion": accountDeletionDocuments,
};

export function getLegalDocument(
  kind: LegalDocumentKind,
  locale: Locale,
): LegalDocument {
  return legalDocumentsByKind[kind][locale];
}
