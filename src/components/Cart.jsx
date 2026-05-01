import { Tabs } from "@heroui/react";

const Cart = () => {
  return (
    <div className="my-5">
      <Tabs className="max-w-md mx-auto">
        <Tabs.ListContainer>
          <Tabs.List aria-label="Options">
            <Tabs.Tab id="overview">
              All Products
              <Tabs.Indicator />
            </Tabs.Tab>
            <Tabs.Tab id="analytics">
              Cart
              <Tabs.Indicator />
            </Tabs.Tab>
            
          </Tabs.List>
        </Tabs.ListContainer>
        
        
      </Tabs>
    </div>
  );
};

export default Cart;
