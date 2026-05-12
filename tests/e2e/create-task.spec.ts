import { test, expect } from '@playwright/test'

test.describe('create-task user journey', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('AC-1: clicking "+ Add Task" opens a form', async ({ page }) => {
    await page.getByTestId('add-task-btn-todo').click()
    await expect(page.getByLabel(/title/i)).toBeVisible()
  })

  test('AC-2: form shows a required Title input and optional Description textarea', async ({ page }) => {
    await page.getByTestId('add-task-btn-todo').click()
    await expect(page.getByLabel(/title/i)).toBeVisible()
    await expect(page.getByLabel(/description/i)).toBeVisible()
  })

  test('AC-3: filling Title and saving creates a task card in the column', async ({ page }) => {
    await page.getByTestId('add-task-btn-todo').click()
    await page.getByLabel(/title/i).fill('E2E task')
    await page.getByRole('button', { name: /save/i }).click()
    await expect(page.getByText('E2E task')).toBeVisible()
    await expect(page.getByLabel(/title/i)).not.toBeVisible()
  })

  test('AC-4: clicking Cancel closes the form without creating a task', async ({ page }) => {
    await page.getByTestId('add-task-btn-todo').click()
    await page.getByLabel(/title/i).fill('Will not be saved')
    await page.getByRole('button', { name: /cancel/i }).click()
    await expect(page.getByLabel(/title/i)).not.toBeVisible()
    await expect(page.getByText('Will not be saved')).not.toBeVisible()
  })

  test('AC-5: saving with empty Title shows a validation error and keeps form open', async ({ page }) => {
    await page.getByTestId('add-task-btn-todo').click()
    await page.getByRole('button', { name: /save/i }).click()
    await expect(page.getByRole('alert')).toContainText(/title is required/i)
    await expect(page.getByLabel(/title/i)).toBeVisible()
  })

  test('Escape key closes the form without creating a task', async ({ page }) => {
    await page.getByTestId('add-task-btn-todo').click()
    await page.keyboard.press('Escape')
    await expect(page.getByLabel(/title/i)).not.toBeVisible()
  })
})
