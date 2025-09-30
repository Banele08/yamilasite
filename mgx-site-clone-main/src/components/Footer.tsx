export const Footer = () => {
  return (
    <footer className="bg-tech-dark text-background py-8">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <h3 className="text-lg font-semibold">
              Yamila <span className="text-primary">Technologies</span>
            </h3>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Made by</span>
            <span className="text-primary font-medium">Yamila Technologies</span>
          </div>
        </div>
      </div>
    </footer>
  );
};