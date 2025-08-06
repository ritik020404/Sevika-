document.addEventListener("DOMContentLoaded", () => {
  let darkmode = localStorage.getItem('darkmode')
  const themeSwitch = document.getElementById('theme-switch')

  const enableDarkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active')
    themeSwitch.checked = true
  }

  const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', null)
    themeSwitch.checked = false
  }

  if (darkmode === "active") {
    enableDarkmode()
  } else {
    disableDarkmode()
  }

  themeSwitch.addEventListener("change", () => {
    themeSwitch.checked ? enableDarkmode() : disableDarkmode()
  })
})
