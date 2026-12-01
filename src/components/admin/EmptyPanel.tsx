const EmptyPanel = ({ title, text }: { title: string; text: string }) => {
  return (
    <section className="max-w-xl py-16 pr-6">
      <h1 className="font-serif text-4xl">{title}</h1>
      <p className="mt-3 text-mist">{text}</p>
    </section>
  );
};

export default EmptyPanel;
