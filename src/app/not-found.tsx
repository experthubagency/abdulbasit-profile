import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section>
      <div className="container-page py-28 lg:py-40">
        <p className="label">Error 404</p>
        <h1 className="display-xl mt-8">Page not found.</h1>
        <p className="mt-8 max-w-md text-lg text-ink/75">
          The page you are looking for does not exist or has moved.
        </p>
        <div className="mt-9">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
