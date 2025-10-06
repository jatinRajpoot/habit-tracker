from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context()
    page = context.new_page()

    # Navigate to the login page
    page.goto("http://localhost:3000/auth/login")

    # Fill in the login form
    page.get_by_label("Username").fill("www")
    page.get_by_label("Password").fill("xxx")
    page.get_by_role("button", name="Submit").click()

    # Wait for navigation to the home page
    page.wait_for_url("http://localhost:3000/home")

    # Take a screenshot of the habit tracker table
    page.screenshot(path="jules-scratch/verification/verification.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)