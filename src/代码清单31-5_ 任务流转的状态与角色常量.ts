export const TRANSITIONS: Record<FlowStatus, FlowStatus[]> = {
  draft: ["submitted"],
  submitted: ["testing", "draft"],
  testing: ["review", "submitted"],
  review: ["approved", "rejected", "testing"],
  approved: [],
  rejected: [],
};

/** 动作到目标状态的映射 */
export const ACTION_TARGET: Record<string, FlowStatus> = {
  SUBMIT: "submitted",
  RECALL: "draft",
  START_TESTING: "testing",
  SUBMIT_REVIEW: "review",
  APPROVE: "approved",
  REJECT: "rejected",
};

/** 各动作所需的角色（未列出则不校验角色） */
export const ACTION_REQUIRED_ROLE: Record<string, string> = {
  APPROVE: "admin",
  REJECT: "admin",
};