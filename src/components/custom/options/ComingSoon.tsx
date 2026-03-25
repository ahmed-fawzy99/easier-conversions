export default function ComingSoon({ title }: { title: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border p-6 text-center text-muted-foreground">
      <p className="font-medium">{title}</p>
      <p className="text-sm mt-1">Coming soon</p>
    </div>
  );
}
