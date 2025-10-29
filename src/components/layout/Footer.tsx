const Footer = () => {
  return (
    <footer className="border-t">
      <div className="container flex h-24 flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
        <p className="text-balance text-center text-sm leading-loose text-muted-foreground">
          &copy; {new Date().getFullYear()} DULCYMIA. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
