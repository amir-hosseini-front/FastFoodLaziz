import { Component, Input, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminIngredientsService, IngredientUnit, RecipeItem } from '../../api/admin-ingredients.service';
import { AdminProductsService } from '../../api/admin-products.service';
import { AdminSelectionGroupsService } from '../../api/admin-selection-groups.service';
import { formatPersianDate, parsePersianDate } from '../persian-date';

@Component({
  selector: 'app-ingredient-management',
  imports: [FormsModule],
  templateUrl: './ingredient-management.component.html',
  styleUrl: './ingredient-management.component.css'
})
export class IngredientManagementComponent implements OnInit {
  @Input() section: 'ingredients' | 'purchases' | 'recipes' = 'ingredients';
  readonly inventory = inject(AdminIngredientsService);
  readonly products = inject(AdminProductsService);
  readonly selectionGroups = inject(AdminSelectionGroupsService);
  readonly formatPersianDate = formatPersianDate;
  ingredientName = '';
  ingredientUnit: IngredientUnit = 'gram';
  ingredientError = '';
  purchaseIngredient = 0;
  purchaseQuantity: number | null = null;
  purchaseUnit = 'gram';
  purchaseAmount: number | null = null;
  purchaseDate = this.today();
  purchaseDescription = '';
  purchaseError = '';
  purchaseSuccess = '';
  selectedProduct = 0;
  selectedGroup = 0;
  selectedOption = '';
  selectedIngredient = 0;
  recipeQuantity: number | null = null;
  recipeItems: RecipeItem[] = [];
  recipeError = '';
  recipeSuccess = '';

  ngOnInit(): void {
    const firstProduct = this.products.products()[0];
    if (firstProduct) {
      this.changeProduct(firstProduct.identifier);
    }
  }

  get selectedPurchaseIngredient() {
    return this.inventory.ingredients().find(ingredient => ingredient.identifier === this.purchaseIngredient);
  }

  addIngredient(): void {
    if (!this.inventory.addIngredient(this.ingredientName, this.ingredientUnit)) {
      this.ingredientError = 'نام ماده را وارد کنید؛ نام تکراری پذیرفته نمی‌شود.';
      return;
    }
    this.ingredientName = '';
    this.ingredientError = '';
  }

  changePurchaseIngredient(identifier: number): void {
    this.purchaseIngredient = Number(identifier);
    this.purchaseUnit = this.selectedPurchaseIngredient?.unit ?? 'gram';
  }

  savePurchase(): void {
    const date = parsePersianDate(this.purchaseDate);
    const quantity = this.purchaseQuantity === null ? 0 : this.purchaseQuantity * (this.purchaseUnit === 'kilogram' ? 1000 : 1);
    if (!date || this.purchaseAmount === null || !this.inventory.addPurchase({ ingredientIdentifier: this.purchaseIngredient, quantity, amount: this.purchaseAmount, date, description: this.purchaseDescription.trim() })) {
      this.purchaseError = 'ماده، مقدار معتبر، مبلغ صحیح و تاریخ شمسی معتبر را وارد کنید.';
      this.purchaseSuccess = '';
      return;
    }
    this.purchaseQuantity = null;
    this.purchaseAmount = null;
    this.purchaseDescription = '';
    this.purchaseError = '';
    this.purchaseSuccess = 'خرید ثبت و به هزینه‌ها اضافه شد.';
  }

  changeProduct(identifier: number): void {
    this.selectedProduct = Number(identifier);
    const recipe = this.inventory.recipes().find(entry => entry.productIdentifier === this.selectedProduct);
    this.selectedGroup = recipe?.groupIdentifier ?? 0;
    this.selectedOption = recipe?.option ?? '';
    this.loadRecipe();
  }

  get availableGroups() {
    const product = this.products.products().find(entry => entry.identifier === this.selectedProduct);
    return this.selectionGroups.groups().filter(group => product?.selectionGroupIdentifiers.includes(group.identifier) && group.selectionType === 'single' && group.required);
  }

  get selectedSelectionGroup() {
    return this.availableGroups.find(group => group.identifier === Number(this.selectedGroup));
  }

  changeGroup(identifier: number): void {
    this.selectedGroup = Number(identifier);
    this.selectedOption = '';
    this.loadRecipe();
  }

  loadRecipe(): void {
    const groupIdentifier = this.selectedGroup || undefined;
    const option = groupIdentifier ? this.selectedOption : undefined;
    this.recipeItems = (this.inventory.recipes().find(recipe => recipe.productIdentifier === this.selectedProduct && recipe.groupIdentifier === groupIdentifier && recipe.option === option)?.items ?? []).map(item => ({ ...item }));
    this.recipeError = '';
    this.recipeSuccess = '';
  }

  addRecipeItem(): void {
    const ingredient = this.inventory.ingredients().find(entry => entry.identifier === Number(this.selectedIngredient));
    const quantity = this.recipeQuantity;
    if (!ingredient || quantity === null || !Number.isFinite(quantity) || quantity <= 0 || (ingredient.unit === 'piece' && !Number.isInteger(quantity)) || this.recipeItems.some(item => item.ingredientIdentifier === ingredient.identifier)) {
      this.recipeError = 'مادهٔ جدید و مقدار معتبر را انتخاب کنید؛ تعداد باید عدد صحیح باشد.';
      return;
    }
    this.recipeItems = [...this.recipeItems, { ingredientIdentifier: ingredient.identifier, quantity }];
    this.recipeQuantity = null;
    this.recipeError = '';
    this.recipeSuccess = '';
  }

  saveRecipe(): void {
    if (!this.products.products().some(product => product.identifier === this.selectedProduct) || (this.selectedGroup && !this.selectedSelectionGroup?.options.some(option => option.title === this.selectedOption)) || !this.inventory.saveRecipe(this.selectedProduct, this.recipeItems, this.selectedGroup || undefined, this.selectedGroup ? this.selectedOption : undefined)) {
      this.recipeError = 'محصول و حداقل یک مادهٔ معتبر را انتخاب کنید.';
      return;
    }
    this.recipeError = '';
    this.recipeSuccess = 'دستور تهیه ذخیره شد.';
  }

  removeRecipeItem(identifier: number): void {
    this.recipeItems = this.recipeItems.filter(item => item.ingredientIdentifier !== identifier);
    this.recipeSuccess = '';
  }

  ingredient(identifier: number) {
    return this.inventory.ingredients().find(entry => entry.identifier === identifier);
  }

  formatNumber(value: number): string {
    return new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 2 }).format(value);
  }

  private today(): string {
    const date = new Date();
    const localDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return formatPersianDate(localDate);
  }
}
