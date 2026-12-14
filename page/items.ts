import { expect, type Locator, type Page} from '@playwright/test';

export class itemsPage {

   //=====================================================================================================
  //                            locators 
 //=======================================================================================================
  private readonly page: Page;
  private readonly itemPageLink: Locator;
  private readonly addItemButton: Locator;
  private readonly itemCodeInput: Locator;
  private readonly itemNameInput: Locator;
  private readonly itemPurchasePriceInput: Locator;
 private readonly itemSelsePriceInput: Locator;
 private readonly itemQuantityInput: Locator;
 private readonly itemCategoryInput: Locator;
 private readonly itemUnitInput: Locator;
  private readonly itemAddedButton: Locator;
  private readonly itemMinStockInput: Locator;
  private readonly itemConfirmDelete:Locator;

  


   //=====================================================================================================
  //                             eror messages locators
 //=======================================================================================================
 private readonly errorMessageForExistingCode: Locator;
 private readonly errorMessageForExistingName: Locator;
 private readonly errorMessageForExcessivePurchasePrice: Locator;
 private readonly errorMessageForExcessiveSelsePrice: Locator; 
 private readonly errorMessageForExcessiveQuantity: Locator;
 private readonly errorMessageForExcessiveMinStock: Locator;
 private readonly errorMessageForEmptyOrSpaceName: Locator;
 private readonly itemSearchInput: Locator;
 private readonly noMatchingItemsMessage: Locator ;
 
   //=====================================================================================================
  //                             URL of the page
 //=======================================================================================================
  private readonly URL: string = 'file:///C:/Users/Girix/Downloads/QA-ERP-validated.html';


  constructor(page: Page) {

   //=====================================================================================================
  //                              locators definitions
 //=======================================================================================================
    this.page = page;
  
    this.itemPageLink = this.itemPageLink = page.locator('a[data-page="items"]');
    this.addItemButton = page.getByRole('button', { name: 'إضافة صنف' });
    this.itemCodeInput = page.locator('xpath=//*[@id="modalRoot"]/div/div/div[2]/div/div[1]/label');
    this.itemNameInput = page.getByRole('textbox', { name: 'اسم الصنف' });
    this.itemPurchasePriceInput = page.getByLabel('سعر الشراء');
    this.itemQuantityInput = page.getByLabel('الكمية الافتتاحية');
    this.itemSelsePriceInput = page.getByLabel('سعر البيع');
    this.itemCategoryInput = page.getByRole('combobox', { name: 'التصنيف' });
    this.itemUnitInput = page.getByRole('combobox', { name: 'الوحدة' });
    this.itemMinStockInput = page.getByLabel('لحد الأدنى للمخزون');
    this.itemAddedButton = page.getByRole('button', { name: 'حفظ' });
    this.itemSearchInput = page.getByRole('textbox', { name: 'بحث بكود الصنف أو الاسم' });
    this.itemConfirmDelete=page.locator('xpath=/html/body/div[5]/div/div[3]/button[1]');


     //=====================================================================================================
    //                             eror messages definitions
   //=======================================================================================================
    this.errorMessageForExistingCode = page.locator('xpath=//*[@id="e_code"]');
    this.errorMessageForExistingName = page.locator('xpath=//*[@id="e_name"]');
    this.errorMessageForExcessivePurchasePrice = page.locator('xpath=//*[@id="e_buy"]');
    this.errorMessageForExcessiveSelsePrice = page.locator('xpath=//*[@id="e_sell"]');
    this.errorMessageForExcessiveQuantity = page.locator('xpath=/html/body/div[2]/div/div/div[2]/div/div[8]/span');
    this.errorMessageForExcessiveMinStock = page.locator('xpath=/html/body/div[2]/div/div/div[2]/div/div[9]/span');
    this.errorMessageForEmptyOrSpaceName = page.locator('xpath=/html/body/div[2]/div/div/div[2]/div/div[2]/span');
    this.noMatchingItemsMessage = page.getByText('لا توجد أصناف مطابقة');

  }
 
 


   //=====================================================================================================
  //                             actions
 //=======================================================================================================


  async openERP(): Promise<void> {
    await this.page.goto(this.URL);
  
  }

  async openItemPage(): Promise<void> {
    await this.itemPageLink.click();
  }

  async addItem(): Promise<void> {
    await this.addItemButton.click();
  }
  async enterItemCode(itemCode: string): Promise<void> {
    await this.itemCodeInput.fill(itemCode);
  }

  async enterItemName(itemName: string): Promise<void> {
    await this.itemNameInput.fill(itemName);
  }

  async enterItemPurchasePrice(itemPurchasePrice: number): Promise<void> {
    await this.itemPurchasePriceInput.fill(itemPurchasePrice.toString());
  }

  async enterItemSelsePrice(itemSelsePrice: number): Promise<void> {
    await this.itemSelsePriceInput.fill(itemSelsePrice.toString());
  }

  async enterItemQuantity(itemQuantity: number): Promise<void> {
    await this.itemQuantityInput.fill(itemQuantity.toString());
  }
  async enterItemMinStock(itemMinStock: number): Promise<void> {
    await this.itemMinStockInput.fill(itemMinStock.toString());
  }
 async selectItemCategory(itemCategory: string): Promise<void> {
  await this.itemCategoryInput.selectOption({ label: itemCategory });
}
async selectItemUnit(itemUnit: string): Promise<void> {
  await this.itemUnitInput.selectOption({ label: itemUnit });
}
async clickItemAddedButton(): Promise<void> {
  await this.itemAddedButton.click();
}



async deleteItemByCode(itemCode: string): Promise<void> {

    const itemRow = this.page.locator('tr').filter({
        has: this.page.getByText(itemCode, { exact: true })
    });

    await expect(itemRow).toHaveCount(1);

    await itemRow.getByRole('button', { name: 'حذف' }).click();
    await this.itemConfirmDelete.click();
}
async editItemByCode(itemCode: string): Promise<void> {
    const itemRow = this.page.locator('tr').filter({
        has: this.page.getByText(itemCode, { exact: true })
    });

    await expect(itemRow).toHaveCount(1);

    await itemRow.getByRole('button', { name: 'تعديل' }).click();
     await this.itemAddedButton.click();
}

async searchItemByCodeOrName(searchTerm: string): Promise<void> {
    await this.itemSearchInput.fill(searchTerm);
    await this.page.waitForTimeout(1000); // Wait for the search results to update
}

   //=====================================================================================================
  //                             assertions
 //=======================================================================================================

 async verifyOpenItemPage(): Promise<void> {
  const currentURL = this.page.url();

  const isCorrectPage = /#items$/.test(currentURL);

  if (!isCorrectPage) {
    throw new Error(
      `BUG: Items page did not open! Expected URL to end with #items | Actual URL: ${currentURL}`
    );
  }
}
  
 async verifyItemAdded(): Promise<void> {
  const successMessage = this.page.locator('.toast.ok').filter({ hasText: 'تمت إضافة الصنف' }).first();

  const isVisible = await successMessage.waitFor({ state: 'visible', timeout: 5000 })
  .then(() => true)
  .catch(() => false);

  if (!isVisible) {
    throw new Error('BUG: Item was not added successfully!');
  }
}

async verifyErrorMessageForExistingCode(): Promise<void> {
  const errorMessage = this.errorMessageForExistingCode;

  const successMessage = this.page
    .getByText('تمت إضافة الصنف', { exact: true })
    .first();

  const result = await Promise.race([
    errorMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'error')
      .catch(() => 'timeout'),

    successMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'success')
      .catch(() => 'timeout')
  ]);

  if (result === 'success') {
    throw new Error(
      'BUG: Duplicate item code was accepted and saved successfully!'
    );
  }

  if (result !== 'error') {
    throw new Error(
      'BUG: Expected duplicate item code validation message did not appear.'
    );
  }

  const actualText = await errorMessage.textContent();

  if (actualText?.trim() !== 'كود الصنف مستخدم بالفعل.') {
    throw new Error(
      `BUG: Incorrect item code validation message. Actual: ${actualText}`
    );
  }
}

async verifyAddItemButtonWorks(): Promise<void> {
  const addItemPopup = this.page.locator('#mTitle');

  const isVisible = await addItemPopup
    .waitFor({ state: 'visible', timeout: 5000 })
    .then(() => true)
    .catch(() => false);

  if (!isVisible) {
    throw new Error(
      'BUG: Add Item button is not working! The Add Item popup did not open.'
    );
  }

  const actualTitle = (await addItemPopup.textContent())?.trim();

  if (actualTitle !== 'إضافة صنف') {
    throw new Error(
      `BUG: Incorrect Add Item popup title! Expected: إضافة صنف | Actual: ${actualTitle}`
    );
  }
}

async verifyErrorMessageForExistingName(): Promise<void> {
  const errorMessage = this.errorMessageForExistingName;

  const successMessage = this.page.getByText('تمت إضافة الصنف', { exact: true }).first();

  const result = await Promise.race([
    errorMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'error')
      .catch(() => 'timeout'),

    successMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'success')
      .catch(() => 'timeout')
  ]);

  if (result === 'success') {
    throw new Error(
      'BUG: Duplicate item name was accepted and saved successfully!'
    );
  }

  if (result !== 'error') {
    throw new Error(
      'BUG: Expected duplicate name validation message did not appear.'
    );
  }

  const actualText = await errorMessage.textContent();

  if (actualText?.trim() !== 'اسم الصنف مستخدم بالفعل.') {
    throw new Error(
      `BUG: Incorrect validation message. Actual: ${actualText}`
    );
  }
}

async verifyErrorMessageForExcessivePurchasePrice(): Promise<void> {
  const errorMessage = this.errorMessageForExcessivePurchasePrice;

  const successMessage = this.page
    .getByText('تمت إضافة الصنف', { exact: true })
    .first();

  const result = await Promise.race([
    errorMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'error')
      .catch(() => 'timeout'),

    successMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'success')
      .catch(() => 'timeout')
  ]);

  if (result === 'success') {
    throw new Error(
      'BUG: Item was saved successfully with a purchase price exceeding the maximum allowed value!'
    );
  }

  if (result !== 'error') {
    throw new Error(
      'BUG: Expected maximum purchase price validation message did not appear.'
    );
  }

  const actualText = await errorMessage.textContent();

  if (actualText?.trim() !== 'الحد الأقصى المسموح به هو 999,999,999.99.') {
    throw new Error(
      `BUG: Incorrect purchase price validation message. Actual: ${actualText}`
    );
  }
}

async verifyErrorMessageForExcessiveSelsePrice(): Promise<void> {
 const errorMessage = this.errorMessageForExcessiveSelsePrice;

  const successMessage = this.page
    .getByText('تمت إضافة الصنف', { exact: true })
    .first();

  const result = await Promise.race([
    errorMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'error')
      .catch(() => 'timeout'),

    successMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'success')
      .catch(() => 'timeout')
  ]);

  if (result === 'success') {
    throw new Error(
      'BUG: Item was saved successfully with a Selse price exceeding the maximum allowed value!'
    );
  }

  if (result !== 'error') {
    throw new Error(
      'BUG: Expected maximum Selse price validation message did not appear.'
    );
  }
  const actualText = await errorMessage.textContent();

  if (actualText?.trim() !== 'الحد الأقصى المسموح به هو 999,999,999.99.') {
    throw new Error(
      `BUG: Incorrect Selse price validation message. Actual: ${actualText}`
    );
  }
}



async verifyErrorMessageForExcessiveQuantity(): Promise<void> {
  const errorMessage = this.errorMessageForExcessiveQuantity;
  const successMessage = this.page
    .getByText('تمت إضافة الصنف', { exact: true })
    .first();

  const result = await Promise.race([
    errorMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'error')
      .catch(() => 'timeout'),

    successMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'success')
      .catch(() => 'timeout')
  ]);

  if (result === 'success') {
    throw new Error(
      'BUG: Item was saved successfully with a quantity exceeding the maximum allowed value!'
    );
  }

  if (result !== 'error') {
    throw new Error(
      'BUG: Expected maximum quantity validation message did not appear.'
    );
  }
   await expect(errorMessage).toHaveText('الحد الأقصى المسموح به هو 999,999.');
}

async verifyErrorMessageForExcessiveMinStock(): Promise<void> {
  const errorMessage = this.errorMessageForExcessiveMinStock;
 const successMessage = this.page
    .getByText('تمت إضافة الصنف', { exact: true })
    .first();

  const result = await Promise.race([
    errorMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'error')
      .catch(() => 'timeout'),

    successMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'success')
      .catch(() => 'timeout')
  ]);

  if (result === 'success') {
    throw new Error(
      'BUG: Item was saved successfully with a MinStock exceeding the maximum allowed value!'
    );
  }

  if (result !== 'error') {
    throw new Error(
      'BUG: Expected maximum MinStock validation message did not appear.'
    );
  }
  const actualText = await errorMessage.textContent();

  if (actualText?.trim() !== 'الحد الأقصى المسموح به هو 999,999.') {
    throw new Error(
      `BUG: Incorrect MinStock validation message. Actual: ${actualText}`
    );
  }
}

async verifyErrorMessageForSpaceName(): Promise<void> {
  const errorMessage = this.errorMessageForEmptyOrSpaceName;
  const successMessage = this.page
    .getByText('تمت إضافة الصنف', { exact: true })
    .first();
    const result = await Promise.race([
    errorMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'error')
      .catch(() => 'timeout'),

    successMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'success')
      .catch(() => 'timeout')
  ]);

  if (result === 'success') {
    throw new Error(
      'BUG: Item was saved successfully with contains only spaces!'
    );
  }

  if (result !== 'error') {
    throw new Error(
      'BUG: Expected empty name validation message did not appear.'
    );
  }
   await expect(errorMessage).toHaveText('لا يمكن إدخال مسافات فقط.');
}

async verifyErrorMessageForEmptyName(): Promise<void> {
  const errorMessage = this.errorMessageForEmptyOrSpaceName;
  const successMessage = this.page
    .getByText('تمت إضافة الصنف', { exact: true })
    .first();
    const result = await Promise.race([
    errorMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'error')
      .catch(() => 'timeout'),

    successMessage.waitFor({ state: 'visible', timeout: 5000 })
      .then(() => 'success')
      .catch(() => 'timeout')
  ]);

  if (result === 'success') {
    throw new Error(
      'BUG: Item was saved successfully with contains only spaces!'
    );
  }

  if (result !== 'error') {
    throw new Error(
      'BUG: Expected empty name validation message did not appear.'
    );
  }
   await expect(errorMessage).toHaveText('هذا الحقل مطلوب.');
}

async verifyItemEdited(): Promise<void> {
  const successMessage = this.page.locator('.toast.ok').filter({ hasText: 'تم تعديل الصنف' }).first();

  const isVisible = await successMessage.waitFor({ state: 'visible', timeout: 5000 })
  .then(() => true)
  .catch(() => false);

  if (!isVisible) {
    throw new Error('BUG: Item was not edited successfully!');
  }
}


async verifyItemNotFound(): Promise<void> {

    const successMessage = this.noMatchingItemsMessage;

  const isVisible = await successMessage.waitFor({ state: 'visible', timeout: 5000 })
  .then(() => true)
  .catch(() => false);

  if (!isVisible) {
    throw new Error('BUG: Item was return no Matching Items');
  }
}
  














}