async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Credit({ className = "" }: { className?: string }) {
  return (
    <p className={`text-center text-sm ${className}`}>
      Copyright &copy; {await currentYear()} All rights reserved. Powered by{" "}
      <a href="http://nextlevelrankers.com/" target="_blank" rel="noopener" className="font-semibold underline underline-offset-4 hover:no-underline">
        Next Level Rankers
      </a>
    </p>
  );
}
