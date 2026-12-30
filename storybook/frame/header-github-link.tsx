import React from "react"
import { GithubIcon } from "@servi-ds/icons"

const REPO_URL = "https://github.com/servfaz/servi-ds"

export function HeaderGithubLink() {
  return (
    <a
      className="frame-header__icon-button"
      href={REPO_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Repositório no GitHub"
      title="GitHub"
    >
      <GithubIcon className="frame-header__icon" aria-hidden />
    </a>
  )
}
