class Array {
    static int countNum(int n) {
        int count = 0;
        while (n != 0) {
            count++;
            n = n / 10;
        }
        System.out.println(count);
        if (count % 2 == 0) {
            System.out.println(count % 2);
            System.out.println("count" + 1);
            return count;
        } else {
            return 0;
        }
    }

    public static void main(String args[]) {
        int nums[] = { 555, 901, 482, 1771 };
        int sum = 0;
        for (int i = 0; i < nums.length; i++) {

            sum = sum + countNum(nums[i]);

        }
        System.out.println("this is total" + sum);
    }
}