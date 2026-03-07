const panels = document.querySelectorAll('.panel')
const scrollHint = document.getElementById('scrollHint')
const wrapper = document.getElementById('galleryWrapper')

// ── helper: is the viewport mobile-sized? ──────────────────
function isMobile() {
    return window.innerWidth < 768
}

// ── Remove active class from all panels ────────────────────
function removeActive() {
    panels.forEach(panel => panel.classList.remove('active'))
}

// ── Scroll active panel into comfortable view on mobile ────
function scrollToPanel(panel) {
    if (!isMobile()) return
    const wrapperRect = wrapper.getBoundingClientRect()
    const panelRect = panel.getBoundingClientRect()
    // target: leave ~16px gap on the left
    const scrollTarget =
        wrapper.scrollLeft + (panelRect.left - wrapperRect.left) - 16
    wrapper.scrollTo({ left: scrollTarget, behavior: 'smooth' })
}

// ── Click handler ──────────────────────────────────────────
panels.forEach((panel) => {
    panel.addEventListener('click', () => {
        removeActive()
        panel.classList.add('active')
        scrollToPanel(panel)
    })
})

// ── Hide scroll hint after first swipe or click ────────────
function hideHint() {
    if (scrollHint) {
        scrollHint.classList.add('hidden')
    }
    wrapper.removeEventListener('scroll', hideHint)
    wrapper.removeEventListener('touchstart', hideHint)
    document.removeEventListener('click', hideHint)
}

if (scrollHint) {
    wrapper.addEventListener('scroll', hideHint, { once: true })
    wrapper.addEventListener('touchstart', hideHint, { once: true })
    // also hide after any panel click
    document.addEventListener('click', hideHint, { once: true })

    // auto-hide hint after 4 seconds anyway
    setTimeout(hideHint, 4000)
}