export type MemberRole = 'OWNER' | 'MEMBER';

export interface Member {
  username: string;
  role: MemberRole;
  joinedAt: string;
}

export interface Invitation {
  /** `XXX-XXX`, usable once. */
  code: string;
  expiresAt: string;
}
