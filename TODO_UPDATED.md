# Address Management Implementation

## ✅ Completed Tasks

### 1. **Address Interfaces** (`src/interfaces/address.ts`)
- Created `AddAddressRequest` interface for request body
- Created `AddAddressSuccessResponse` interface for successful API response
- Created `AddAddressFailedResponse` interface for failed API response
- Created `AddressData` interface for address data structure
- ✅ **NEW**: Added `DeleteAddressSuccessResponse` and `DeleteAddressFailedResponse` interfaces
- ✅ **NEW**: Added `GetAddressesSuccessResponse` interface

### 2. **Server Actions** (`src/app/actions/address.ts`)
- Implemented `addAddress` function using axios
- Added proper error handling for token expiration
- Handles both success and failure responses according to API specification
- Includes token in request headers as required
- ✅ **NEW**: Implemented `deleteAddress` function for DELETE requests
- ✅ **NEW**: Implemented `getAddresses` function for GET requests

### 3. **Address Components** (`src/components/Address/`)
- **AddressForm.tsx**: Clean, responsive address form with validation
- ✅ **NEW**: **AddressList.tsx**: Component to display and manage existing addresses
- ✅ **NEW**: **index.ts**: Updated to export both components

### 4. **Address Page** (`src/app/(pages)/addresses/page.tsx`)
- Created dedicated page for address management
- Added proper metadata for SEO
- Clean, user-friendly interface
- ✅ **UPDATED**: Now includes both form and list in a grid layout

### 5. **Navigation Integration** (`src/components/Navbar/Navbar.tsx`)
- Added "My Addresses" link to user dropdown menu
- Only visible to authenticated users

## 🔧 Technical Implementation Details

### API Integration
- **POST** `https://ecommerce.routemisr.com/api/v1/addresses` - Add address
- **DELETE** `https://ecommerce.routemisr.com/api/v1/addresses/{id}` - Delete address
- **GET** `https://ecommerce.routemisr.com/api/v1/addresses` - Get addresses
- All endpoints require token authentication in headers

### Error Handling
- **Token Expiration**: Automatically detects "Expired Token" message and signs out user
- **Network Errors**: Graceful error handling with user-friendly messages
- **Validation**: Form validation on both client and server side
- **Delete Operations**: Confirmation and loading states for delete actions

### User Experience Features
- **Address List**: Displays all user addresses with delete functionality
- **Empty State**: Shows helpful message when no addresses exist
- **Loading States**: Proper loading indicators for all operations
- **Success Feedback**: Toast notifications for successful operations
- **Error Feedback**: Clear error messages for failed operations

## 🚀 Usage

### **Adding Addresses**
1. Navigate to "My Addresses" in the user dropdown menu
2. Fill in the form with name, details, phone, and city
3. Click "Add Address" to submit
4. Success/error messages appear via toast notifications

### **Managing Addresses**
1. View all existing addresses in the right column
2. Click the trash icon to delete an address
3. Confirm deletion with loading state
4. Address is removed from the list immediately

### **Token Handling**
- If token expires during any operation, user is automatically logged out
- Redirected to login page with appropriate error message
- All operations check authentication status before proceeding

## 🔮 Future Enhancements

### Potential Next Steps
- [ ] **Edit Address**: Allow editing of existing addresses
- [ ] **Set Default Address**: Mark one address as default for checkout
- [ ] **Address Validation**: Add address validation (postal codes, phone format)
- [ ] **Address Autocomplete**: Integrate Google Places API for address suggestions
- [ ] **Bulk Operations**: Select multiple addresses for deletion
- [ ] **Address Categories**: Work, home, etc.
- [ ] **Export Addresses**: Download addresses as CSV

## 🧪 Testing

The implementation handles:
- ✅ Valid address submission
- ✅ Address deletion with proper error handling
- ✅ Fetching and displaying address list
- ✅ Token expiration scenarios
- ✅ Network errors
- ✅ Form validation
- ✅ Authentication checks
- ✅ User feedback via toast messages
- ✅ Automatic logout on token expiration
- ✅ Empty states and loading indicators

## 📁 Updated File Structure
```
src/
├── interfaces/
│   └── address.ts                    # Address type definitions (updated)
├── app/
│   ├── actions/
│   │   └── address.ts               # Server actions (updated with delete/get)
│   └── (pages)/
│       └── addresses/
│           └── page.tsx             # Address management page (updated)
└── components/
    └── Address/
        ├── AddressForm.tsx          # Address form component
        ├── AddressList.tsx          # Address list component (new)
        └── index.ts                 # Component exports (updated)
