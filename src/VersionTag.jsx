export function VersionTag({ version, prefixText = "Version", className }) {
  return (
    <span className={className}>
      {prefixText}: {version}
    </span>
  );
}

export default VersionTag;
