
// Brand image + name (navbar and footer).
export default function Logo() {
  return (
    <span className="logo">
      <img
        src="/public/QaziLogo.png"
        alt="Qazi Medicine Company Logo"
        className="logo__image"
      />

      <span className="logo__text">
        <strong>Qazi Medicine Company</strong>
        <small>Wholesale Medicine Distribution</small>
      </span>
    </span>
  );
}
