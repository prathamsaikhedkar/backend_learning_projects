// import * as z from 'zod'
// import taskSchema from './src/schemas/task.schemas.js';

// // const Player = z.object({
// //     name: z.string(),
// //     xp: z.number()
// // })

// // try {
// //     const data = Player.parse({name: "uai", xp:89})
// //     console.log(data);
// // } catch (error) {
// //     if (error instanceof z.ZodError) {
// //         console.log(error.issues);
// //     }
// // }

// // const result = Player.safeParse({name: "90", xp: "90"})
// // if (result.success) {
// //     console.log(result.data);
// // } else {
// //     console.log(result.error.issues);
// // }



// // const next = (error,req,res,next) => {
// //     console.log(error.status, error.message);
// // }

// // if ("123" != "admin") {
// //     next(apiError(403,"access denied"))
// // }

// const result =  taskSchema.safeParse({title:"ui",status:"completed"});
//     if (!result.success) {
//         // throw new ApiError(400,result.error.issues,true)
//         console.log(result.error.issues);
//     }
//     console.log(result.data);
//     const {title,description,status,priority,dueDate} = result.data
//     console.log(description);


try {

const response = await fetch('http://localhost:3000/submissions?wait=true',
    {
        method: 'post',
        headers: {
            'Content-Type': "application/json",
            "X-Auth-Token": "dev-token",
        },
        body: JSON.stringify(
            {
  "language_id": 71,
  "source_code": "import sys\nimport json\n\ndef two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        complement = target - num\n        if complement in seen:\n            return [seen[complement], i]\n        seen[num] = i\n    return []\n\ndef main():\n    # Read all lines from standard input\n    input_data = sys.stdin.read().splitlines()\n    if not input_data:\n        return\n    \n    # First line indicates how many test cases are provided\n    num_test_cases = int(input_data[0])\n    line_idx = 1\n    \n    for _ in range(num_test_cases):\n        if line_idx >= len(input_data):\n            break\n        # Parse the array of numbers\n        nums = json.loads(input_data[line_idx])\n        # Parse the target value\n        target = int(input_data[line_idx + 1])\n        line_idx += 2\n        \n        # Execute and print the result\n        result = two_sum(nums, target)\n        print(json.dumps(result))\n\nif __name__ == '__main__':\n    main()",
  "stdin": "3\n[2,7,11,15]\n9\n[3,2,4]\n6\n[3,3]\n6",
  "expected_output": "[0, 1]\n[1, 2]\n[0, 1]",
  "cpu_time_limit": 2.0,
  "memory_limit": 128000
}
        )
    }
)



    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json(); // Parse the response JSON
    console.log('Success:', data);
  } catch (error) {
    console.error('Network or Parsing Error:', error);
  }
