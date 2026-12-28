// What is complexity?
/*
    Algorithm complexity measures how a program’s execution time and memory usage scale 
    as the input size (n) grows, typically expressed using Big O notation.
*/
/**
 * Algorithm complexity is simply how much slower a program gets—or how much more memory 
 * it eats—when you give it more data.
 */
/**
 * Type of Complexity
 * 
 * #1: Time Complexity: 
 * 
 * Time complexity is simply the number of steps your code takes to finish as the input grows bigger.
 * 
 * =========
 * Time Complexity decribes how the number of operation perrformed by an alogrithm or program changes
 * when input size increases;
 * 
 * #1 O(1)                      Constant
 * #2 O(log n)                  Logirthimic
 * #3 O(n)                      Linear
 * #4 O(n log n)                Linearithimic
 * #5 O(n²)                     Quatridic
 * #6 O(2ⁿ)                     Exponential
 * #7 O(n!)                     Factorial
 */
/*
Examples: 
    #1: O(1) Constant (Excellent performance)
        #Real-world scenario: Finding a patient's details using Patient ID.
        # Imagine a healthcare application where you have stored patient details in a JavaScript object 
        # using patient IDs as keys.
        const patients = {
                P101: { name: "Rahul", age: 35 },
                P102: { name: "Amit", age: 40 },
                P103: { name: "Priya", age: 28 },
                P104: { name: "Neha", age: 32 }
            };

            function getPatient(patientId) {
                return patients[patientId];
            }

            console.log(getPatient("P103"));

            // Instead of checking every patient one by one, JavaScript accesses the property using its key.

            Total patients	    Lookup operations (conceptually)
            100	                1
            10,000	            1
            1,000,000	        1

            Time Complexity: O(1) average

    #2: O(log n) – Logarithmic Time (Highly efficient)
        #Real-world scenario: Searching for a transaction in a sorted transaction history.
        #Imagine a banking application containing 1 million transactions sorted by transaction ID.
        #Instead of checking every transaction, we can use Binary Search.
        const transactions = [
            1001, 1005, 1010, 1015, 1020,
            1025, 1030, 1035, 1040, 1045,
            1050, 1055, 1060, 1065, 1070
        ];

        function findTransaction(arr, target) {
            let left = 0;
            let right = arr.length - 1;

            while (left <= right) {
                const mid = Math.floor((left + right) / 2);

                if (arr[mid] === target) {
                    return mid;
                }

                if (arr[mid] < target) {
                    left = mid + 1;
                } else {
                    right = mid - 1;
                }
            }

            return -1;
        }

        console.log(findTransaction(transactions, 1050));

        For 1 million records, Binary Search requires approximately 20 comparisons in the worst case.
        how to know the log step;
        console.log(Math.ceil(Math.lob2(arraySize)))

        Time Complexity: O(log n)
        Other real-world examples:
        - Searching in sorted patient records.
        - Finding a product in a sorted catalog.
        - Searching in a balanced search tree.
        - Finding an element in a sorted array.
        Important: Binary Search requires sorted data. If you first need to sort the data, include that sorting cost in the overall complexity.

    #3: O(n) – Linear Time(Good performance)
        Real-world scenario: Generating a dashboard from patient records.
        Imagine a healthcare dashboard that needs to calculate the total number of active patients.
        const patients = [
            { id: 1, name: "Rahul", status: "Active" },
            { id: 2, name: "Amit", status: "Inactive" },
            { id: 3, name: "Priya", status: "Active" },
            { id: 4, name: "Neha", status: "Active" }
        ];

        function getActivePatients(patients) {
            let count = 0;

            for (let i = 0; i < patients.length; i++) {
                if (patients[i].status === "Active") {
                    count++;
                }
            }

            return count;
        }

        console.log(getActivePatients(patients));

        Patient 1 → Active
        Patient 2 → Inactive
        Patient 3 → Active
        Patient 4 → Active
                    |
                    v
        Total Active = 3

        Patients	Records checked
        100	        100
        1,000	    1,000
        10,000	    10,000
        Time Complexity: O(n)

    #4  O(n log n) – Linearithmic Time
        Efficient for large datasets
        Real-world scenario: Sorting products by price in an e-commerce application.

        Imagine Amazon-like functionality where users can sort 100,000 products from lowest to highest price.
        const products = [
            { name: "Laptop", price: 60000 },
            { name: "Mobile", price: 25000 },
            { name: "Headphones", price: 3000 },
            { name: "Monitor", price: 15000 },
            { name: "Keyboard", price: 2000 }
        ];

        function sortProducts(products) {
            return [...products].sort((a, b) => a.price - b.price);
        }

        console.log(sortProducts(products));


        What happens internally?

        Efficient sorting algorithms such as Merge Sort divide the dataset into smaller parts, sort them, and merge the results.
                    8 Products
                        |
                Divide into 2
                /        \
            4 Products   4 Products
                /  \         /  \
            2    2       2    2
            |    |       |    |
            1    1       1    1
                        |
                Merge sorted
                        |
                Sorted Products


        - Number of division levels: log n.
        - Work per level: approximately n.
        O(n log n)

        Time Complexity: O(n log n)
        Other real-world examples:
        - Sorting transactions by date or amount.
        - Sorting patients by appointment date.
        - Sorting products by ratings.
        - Sorting large datasets using Merge Sort or Heap Sort.
        Important JavaScript interview point: Array.prototype.sort() has implementation-dependent performance guarantees. 
        Modern engines use optimized sorting implementations, but don't assume every sort is literally Merge Sort.
    
    5# O(n²) – Quadratic Time
        Avoid for large datasets where possible
        Real-world scenario: Finding duplicate patients based on email address.

        Imagine a healthcare application that has imported patient records from multiple hospitals.

        You want to identify duplicate patient records.

        A basic approach compares every patient with every other patient.
        const patients = [
            { name: "Rahul", email: "rahul@gmail.com" },
            { name: "Amit", email: "amit@gmail.com" },
            { name: "Priya", email: "priya@gmail.com" },
            { name: "Rahul", email: "rahul@gmail.com" }
        ];

        function findDuplicates(patients) {
            for (let i = 0; i < patients.length; i++) {
                for (let j = i + 1; j < patients.length; j++) {

                    if (patients[i].email === patients[j].email) {
                        console.log("Duplicate:", patients[i].email);
                    }
                }
            }
        }

        findDuplicates(patients);


        How it works:
        Patient 1 compares with Patient 2, 3, 4
        Patient 2 compares with Patient 3, 4
        Patient 3 compares with Patient 4


        For n records, the number of comparisons is:
        \[
        \frac{n(n-1)}{2}
        \]

        Which simplifies to:
        \[
        O(n^2)
        \]

        Patients	Approx. comparisons
        10	        45
        100	        4,950
        1,000	    499,500
        10,000	    x49,995,000

        Time Complexity: O(n²)
        How would you optimize this?
        Use JavaScript Set.
        function findDuplicates(patients) {
            const emails = new Set();

            for (const patient of patients) {
                if (emails.has(patient.email)) {
                    console.log("Duplicate:", patient.email);
                }

                emails.add(patient.email);
            }
        }


        Now we don't compare every patient with every other patient.
        - Before: O(n²)
        - After: O(n) expected time
        - Additional space: O(n)
        This is a very common optimization question in senior developer interviews.
*/

