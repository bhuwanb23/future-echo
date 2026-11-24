export type EchoRuntimeState =
  | "ARRIVAL"
  | "GREETING"
  | "RECOGNITION"
  | "REFLECTION"
  | "TRUTH"
  | "INVITATION"
  | "LETTER_TRANSITION";

export const ECHO_RUNTIME_ORDER: EchoRuntimeState[] = [
  "ARRIVAL",
  "GREETING",
  "RECOGNITION",
  "REFLECTION",
  "TRUTH",
  "INVITATION",
  "LETTER_TRANSITION",
];

export function nextEchoState(state: EchoRuntimeState): EchoRuntimeState {
  const index = ECHO_RUNTIME_ORDER.indexOf(state);
  if (index < 0 || index === ECHO_RUNTIME_ORDER.length - 1) {
    return state;
  }
  return ECHO_RUNTIME_ORDER[index + 1];
}