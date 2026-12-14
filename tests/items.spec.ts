
import { test, expect } from '@playwright/test';
import { itemsPage } from '../page/items.js';
import itemData from '../data/item.json' with { type: 'json' };
import { afterEach } from 'node:test';

  // Generate a unique item code for each test run
 const  uniqueCode = Math.random().toString(36).substring(2, 10);
 
async function addNewItem(page: any, itemCode: string, itemName: string, itemPurchasePrice: number, itemSelsePrice: number, itemQuantity: number,itemMinStock: number, itemCategory: string, itemUnit: string): Promise<string> {

    const itemsPages = new itemsPage(page);
    await itemsPages.addItem();
    await itemsPages.enterItemCode(itemCode);
    await itemsPages.enterItemName(itemName);
    await itemsPages.enterItemPurchasePrice(itemPurchasePrice);
    await itemsPages.enterItemSelsePrice(itemSelsePrice);
    await itemsPages.enterItemQuantity(itemQuantity);
    await itemsPages.enterItemMinStock(itemMinStock);
    await itemsPages.selectItemCategory(itemCategory);
    await itemsPages.selectItemUnit(itemUnit);
    await itemsPages.clickItemAddedButton();
    return uniqueCode;
}



test('TC001 - Verify open item page', async ({ page }) => {

    const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });

    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });

    await test.step('Step 3 - Verify Item Page', async () => {
        await itemsPages.verifyOpenItemPage();
    });

});

test('TC002 - Verify add item button works and opens popup', async ({ page }) => {
    const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });

    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });

    await test.step('Step 3 - Click Add Item Button', async () => {
        await itemsPages.addItem();
    });
});


test('TC003 - Verify add item with valid data', async ({ page }) => {
  
  const itemsPages = new itemsPage(page);
    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });

    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });
    await test.step('Step 3 - Enter Item Details and Click Add Button', async () => {
     
      await addNewItem(page, uniqueCode, itemData.validData.ItemName, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock, itemData.validData.ItemCategory, itemData.validData.ItemUnit);

    });
    await test.step('Step 4 - Verify Item Added', async () => {
        await itemsPages.verifyItemAdded();
    });
});

test('TC004 - Verify add item with existing code', async ({ page }) => {
  const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });

    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });

    await test.step('Step 3 - Add Item with New Code', async () => {
      await addNewItem(page, uniqueCode, itemData.validData.ItemName, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock, itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });
    await test.step('Step 4 - verify Item Added successfully', async () => {
        await itemsPages.verifyItemAdded();
    });

    await test.step('Step 5 - Add Item with Existing Code', async () => {
        await addNewItem(page, uniqueCode, itemData.validData.ItemName, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock,       itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });
    await test.step('Step 6 - Verify Error Message for Existing Code', async () => {
        await itemsPages.verifyErrorMessageForExistingCode();
    });
});

test('TC005 - Verify add item with existing Name', async ({ page }) => {
       const itemsPages = new itemsPage(page);
    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });

    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });

    await test.step('Step 3 - Add Item with New Name', async () => {
      await addNewItem(page, uniqueCode, itemData.validData.ItemName, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock, itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });
    await test.step('Step 4 - Verify Item Added successfully', async () => {
        await itemsPages.verifyItemAdded();
    });
    
    await test.step('Step 5 - Add Item with Existing Name', async () => {
        await addNewItem(page, uniqueCode + '1', itemData.validData.ItemName, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock,             itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });

    await test.step('Step 6 - Verify Error Message for Existing Name', async () => {
        await itemsPages.verifyErrorMessageForExistingName();
    });
});

test('TC006 - Verify add item with excessive maximum purchase price', async ({ page }) => {
    const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });
    
    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });


    await test.step('Step 3 - Add Item with Excessive Purchase Price', async () => {
        await addNewItem(page, uniqueCode, itemData.validData.ItemName, itemData.invalidData.ItemPurchasePriceMax, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock, itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });

    await test.step('Step 4 - Verify Error Message for Excessive Purchase Price', async () => {
      await itemsPages.verifyErrorMessageForExcessivePurchasePrice();
    });


});

test('TC007 - Verify add item with excessive maximum Selse price', async ({ page }) => {
    const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });
    
    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });


    await test.step('Step 3 - Add Item with Excessive Selse Price', async () => {
        await addNewItem(page, uniqueCode, itemData.validData.ItemName, itemData.validData.ItemPurchasePrice, itemData.invalidData.ItemSelsePriceMax, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock, itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });

    await test.step('Step 4 - Verify Error Message for Excessive Selse Price', async () => {
      await itemsPages.verifyErrorMessageForExcessiveSelsePrice();
    });


});

test('TC008 - Verify add item with excessive maximum quantity', async ({ page }) => {
    const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });
    
    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    }); 
    await test.step('Step 3 - Add Item with Excessive Quantity', async () => {
        await addNewItem(page, uniqueCode, itemData.validData.ItemName, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.invalidData.ItemQuantityMax, itemData.validData.ItemMinStock, itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });

    await test.step('Step 4 - Verify Error Message for Excessive Quantity', async () => {
      await itemsPages.verifyErrorMessageForExcessiveQuantity();
    }); 

});

test('TC009 - Verify add item with excessive maximum min stock', async ({ page }) => {
    const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });
    
    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });
    await test.step('Step 3 - Add Item with Excessive Min Stock', async () => {
        await addNewItem(page, uniqueCode, itemData.validData.ItemName, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.invalidData.ItemMinStockMax, itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });

    await test.step('Step 4 - Verify Error Message for Excessive Min Stock', async () => {
      await itemsPages.verifyErrorMessageForExcessiveMinStock();
    });

}); 

test('TC010 - Verify add item with space name', async ({ page }) => {
    const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });
    
    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });
    await test.step('Step 3 - Add Item with Space Name', async () => {
        await addNewItem(page, uniqueCode, itemData.invalidData.ItemNameSpace, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock, itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });
    
    await test.step('Step 4 - Verify Error Message for Space Name', async () => {
      await itemsPages.verifyErrorMessageForSpaceName();
    });
    
});


test('TC011 - Verify add item with empty name', async ({ page }) => {
    const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });
    
    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });
    await test.step('Step 3 - Add Item with Empty Name', async () => {
        await addNewItem(page, uniqueCode, itemData.invalidData.ItemNameEmpty, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock, itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });
    
    await test.step('Step 4 - Verify Error Message for Empty Name', async () => {
      await itemsPages.verifyErrorMessageForEmptyName();
    });
    
});

test('TC012 - Delete the item added ', async ({ page }) => {
    const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });
    
    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });
    await test.step('Step 3 - Add Item with Valid Data', async () => {
        await addNewItem(page, uniqueCode, itemData.validData.ItemName, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock, itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });
    await test.step('Step 4 - Verify Item Added successfully', async () => {
        await itemsPages.verifyItemAdded();
    }); 
    await test.step('Step 5 - Delete the item added', async () => {
        
        await itemsPages.deleteItemByCode(uniqueCode);
    });
     await test.step('Step 6 - Search with Delete code', async () => {
        await itemsPages.searchItemByCodeOrName(uniqueCode);
    });
    await test.step('Step 7 - verify Item Not Found',async()=>{
        await itemsPages.verifyItemNotFound();
    });
});


test('TC013 - Edit the item added ', async ({ page }) => {
    const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });
    
    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });
    await test.step('Step 3 - Add Item with Valid Data', async () => {
        await addNewItem(page, uniqueCode, itemData.validData.ItemName, itemData.validData.ItemPurchasePrice, itemData.validData.ItemSelsePrice, itemData.validData.ItemQuantity, itemData.validData.ItemMinStock, itemData.validData.ItemCategory, itemData.validData.ItemUnit);
    });
    await test.step('Step 4 - Verify Item Added successfully', async () => {
        await itemsPages.verifyItemAdded();
    }); 
    await test.step('Step 5 - Edit the item added', async () => {
        await itemsPages.editItemByCode(uniqueCode);

    });
    await test.step('Step 6 - Verify Item Edited successfully', async () => {
        await itemsPages.verifyItemEdited();
    });
});

test( 'TC014 - Search with invalid code', async ({ page }) => {
     const itemsPages = new itemsPage(page);

    await test.step('Step 1 - Open ERP', async () => {
        await itemsPages.openERP();
    });
    
    await test.step('Step 2 - Open Item Page', async () => {
        await itemsPages.openItemPage();
    });
    await test.step('Step 3 - Search with invalid code', async () => {
        await itemsPages.searchItemByCodeOrName(itemData.invalidData.ItemCode);
    });
    await test.step('Step 4 - verify Item Not Found',async()=>{
        await itemsPages.verifyItemNotFound();
    });
    
});

