import { Button } from "@/components/ui/button";
import { LogIn, LogOut, Loader } from "lucide-react";
import { useWeb3 } from "@/context/web3-provider";

const Header = ({ isConnected, userAddress, onConnect, onDisconnect }: { isConnected: boolean; userAddress: string; onConnect: () => void; onDisconnect: () => void; }) => {
    const { isConnecting } = useWeb3();

    return (
    <header className="flex justify-between items-center py-4 px-4 md:px-0">
      <div className="flex items-center gap-2">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
          <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M2 7L12 12L22 7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M12 12V22" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M7 4.5L17 9.5" stroke="hsl(var(--accent))" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <h1 className="text-2xl font-bold font-headline text-foreground">StakeWise</h1>
      </div>
      <Button
        onClick={isConnected ? onDisconnect : onConnect}
        variant="outline"
        className="border-primary/50 text-primary hover:bg-primary/10 hover:text-accent font-code"
        disabled={isConnecting}
      >
        {isConnecting ? (
            <Loader className="mr-2 h-4 w-4 animate-spin" />
        ) : isConnected ? (
          <>
            <LogOut className="mr-2 h-4 w-4" />
            {userAddress.substring(0, 6)}...{userAddress.substring(userAddress.length - 4)}
          </>
        ) : (
          <>
            <LogIn className="mr-2 h-4 w-4" />
            Connect Wallet
          </>
        )}
      </Button>
    </header>
  );
}

  export default Header;
