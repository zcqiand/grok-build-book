 * Do not edit manually.
 * (title)
 * OpenAPI spec version: 0.0.0
 */

/* …（中略：文件头前两行含生成器签名与装饰符，按围栏禁 emoji 纪律省略；此处往下至
   CreateSysMenuRequest 之间为其余契约类型，源文件 7-39 行）… */

export interface CreateSysMenuRequest {
  parentId?: string;
  title: string;
  type: SysMenuType;
  path?: string;
  component?: string;
  perms?: string;
  icon?: string;
  sortOrder?: number;
}

export interface CreateSysRoleRequest {
  clientId: string;
  /**
   * @minLength 1
   * @maxLength 64
   */
  roleCode: string;
  /**
   * @minLength 1
   * @maxLength 64
   */
  roleName: string;
  description?: string;
  isPreset?: boolean;
}

/* …（中略：CreateSysUserRequest 等其余类型，源文件 67-196 行）… */

export interface SubscribeTenantApplicationRequest {
  clientId: string;
  expireTime?: string;
}

/* …（中略：SwitchTenantResponse，源文件 203-208 行）… */

export interface SysMenu {
  id: string;
  clientId: string;
  parentId: string;
  title: string;
  type: SysMenuType;
  path?: string;
  component?: string;
  perms?: string;
  icon?: string;
  sortOrder: number;
  status: number;
  createdAt: string;
}

export type SysMenuType = (typeof SysMenuType)[keyof typeof SysMenuType];

// eslint-disable-next-line @typescript-eslint/no-redeclare
export const SysMenuType = {
  directory: "directory",
  menu: "menu",
  button: "button",
} as const;

export interface SysRole {
  id: string;
  tenantId: string;
  clientId: string;
  /**
   * @minLength 1
   * @maxLength 64
   */
  roleCode: string;
  /**
   * @minLength 1
   * @maxLength 64
   */
  roleName: string;
  description?: string;
  isPreset: boolean;
  status: number;
  createdAt: string;
  updatedAt: string;
}

/* …（中略：SysUser 等其余类型，源文件 255-295 行）… */

export interface TenantApplication {
  id: string;
  tenantId: string;
  clientId: string;
  status: number;
  expireTime?: string;
  createdAt: string;
}

/* …（中略：TenantMemberStatus 等其余类型，源文件 306-386 行）… */

export interface UpdateSysMenuRequest {
  parentId?: string;
  title?: string;
  type?: SysMenuType;
  path?: string;
  component?: string;
  perms?: string;
  icon?: string;
  sortOrder?: number;
  status?: number;
}

export interface UpdateSysRoleRequest {
  /**
   * @minLength 1
   * @maxLength 64
   */
  roleName?: string;
  description?: string;
  status?: number;
}

export interface UpdateSysUserRequest {
  email?: string;
  mobile?: string;
}

export interface UpdateTenantApplicationRequest {
  status: number;
  expireTime?: string;
}