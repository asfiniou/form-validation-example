# Πώς να Σκέφτεσαι το Validation - Βήμα Βήμα

## Σκέψη 1: Τι θέλω να ελέγξω;
Για κάθε πεδίο, ρώτα τον εαυτό σου:
- Είναι required? (πρέπει να έχει τιμή)
- Πρέπει να έχει συγκεκριμένη μορφή? (π.χ. email)
- Πρέπει να έχει ελάχιστο μήκος? (π.χ. password 8 χαρακτήρες)

## Σκέψη 2: Πώς το ελέγχω;
```javascript
// Ελέγχος αν είναι κενό
if (!formData.firstName) {
    // κενό!
}

// Ελέγχος με trim (αφαιρεί spaces)
if (!formData.firstName.trim()) {
    // κενό ή μόνο spaces!
}
```

## Σκέψη 3: Πού αποθηκεύω το error;
```javascript
// Δημιουργώ ένα αντικείμενο
const errors = {};

// Προσθέτω error αν χρειάζεται
if (!formData.firstName.trim()) {
    errors.firstName = 'First name is required';
}
```

## Σκέψη 4: Πώς το ελέγχω ένα-ένα;
Γράφεις ένα if statement για κάθε πεδίο:
```javascript
// 1. First Name
if (!formData.firstName.trim()) {
    errors.firstName = 'First name is required';
}

// 2. Last Name  
if (!formData.lastName.trim()) {
    errors.lastName = 'Last name is required';
}

// 3. Email (δύο ελέγχοι!)
if (!formData.email.trim()) {
    errors.email = 'Email is required';
} else if (!emailIsValid(formData.email)) {
    errors.email = 'Invalid email format';
}
```

## Σκέψη 5: Τι κάνω μετά;
```javascript
// Αποθηκεύω όλα τα errors
setErrors(errors);

// Αν δεν υπάρχουν errors, το form είναι valid
if (Object.keys(errors).length === 0) {
    // Submit το form!
}
```

## Pattern που επαναλαμβάνεται:
```javascript
if (condition) {
    errors.fieldName = 'Error message';
}
```

## Tips:
1. Ξεκίνα με ένα πεδίο - μην προσπαθείς να τα κάνεις όλα μαζί
2. Test το validation για κάθε πεδίο ξεχωριστά
3. Το email regex είναι δύσκολο - μπορείς να το αντιγράψεις από internet
4. Χρησιμοποίησε `.trim()` για text inputs για να αφαιρέσεις spaces
