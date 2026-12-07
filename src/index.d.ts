export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface LookupEcommerceRegistrationInput {
	/** 사업자등록번호 10자리입니다. 하이픈은 빼도 되고 넣어도 됩니다(예: `1234567890`, `123-45-67890`). 검증 숫자가 맞지 않으면 조회하지 않습니다. */
	biz_no: string;
}
/** 통신판매업 신고 조회 */
export function lookupEcommerceRegistration(input: LookupEcommerceRegistrationInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	lookupEcommerceRegistration(input: LookupEcommerceRegistrationInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof lookupEcommerceRegistration;
export default main;
