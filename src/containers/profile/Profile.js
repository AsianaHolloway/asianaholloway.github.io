import React, { useContext } from "react";
import Contact from "../contact/Contact";
import StyleContext from "../../contexts/StyleContext";

export default function Profile() {
  // We still load StyleContext in case theme is needed later
  const { isDark } = useContext(StyleContext);

  // Instead of trying to load profile.json (which doesn't exist),
  // we simply return your Contact section — clean and error‑free.
  return <Contact isDark={isDark} />;
}
