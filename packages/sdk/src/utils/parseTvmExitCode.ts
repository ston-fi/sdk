/**
 * Extracts a TVM exit code from known TonClient and TonClient4 error messages.
 *
 * TonClient and TonClient4 report TVM exit codes only in error messages.
 * Returns undefined for unrecognized errors.
 *
 * Calls to this utility can be replaced with direct exit code access once
 * structured errors are available across the supported @ton/ton versions.
 * @see https://github.com/ton-org/ton/issues/213
 */
export function parseTvmExitCode(error: unknown): number | undefined {
  if (!(error instanceof Error)) return undefined;

  const match = error.message.match(
    /^(?:Unable to execute get method\. Got exit_code: |Exit code: )(-?\d+)$/,
  );

  return match ? Number(match[1]) : undefined;
}
