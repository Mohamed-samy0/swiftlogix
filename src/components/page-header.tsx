type PageHeaderProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-[30px] leading-tight font-bold tracking-[-0.03em] md:text-[34px]">
          {title}
        </h1>
        {description && (
          <p className="text-muted-foreground text-[15px]">{description}</p>
        )}{" "}
      </div>
      {action}
    </header>
  );
}
