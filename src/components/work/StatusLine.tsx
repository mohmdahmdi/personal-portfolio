const StatusLine = ({ children }: { children: string }) => {
  return (
    <p className="mt-16 border-t border-white/10 pt-6 font-mono text-xs uppercase tracking-[0.16em] text-mist">
      {children}
    </p>
  );
};

export default StatusLine;
